import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { useQueryClient } from "@tanstack/react-query";
import { getListProductsQueryKey, useListProducts, type Product } from "@workspace/api-client-react";
import { catalogSnapshot } from "@/data/catalog";

type AdminProduct = Product & { slug?: string | null };
type Draft = { id?: number; name: string; brand: string; description: string; isNewArrival: boolean; imageUrl: string };

const KEY_STORAGE = "ozy_admin_key";
const EMPTY: Draft = { name: "", brand: "", description: "", isNewArrival: true, imageUrl: "" };
const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-base outline-none transition-colors focus:border-primary";
const primaryButton =
  "min-h-12 bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-accent disabled:opacity-50";

class ApiError extends Error {}

async function api<T>(key: string, path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("x-admin-key", key);
  if (typeof init.body === "string") headers.set("content-type", "application/json");
  const res = await fetch(`/api${path}`, { ...init, headers });
  if (res.status === 401) throw new ApiError("Password galat hai.");
  if (res.status === 403) throw new ApiError("Admin abhi band hai: server par ADMIN_API_KEY set nahi hai.");
  if (res.status === 429) throw new ApiError("Bahut baar try kiya. 15 minute baad dobara karein.");
  if (!res.ok) throw new ApiError(`Kaam nahi hua (error ${res.status}). Dobara try karein.`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

/** Phone ki badi photo ko beech se square aur 1000px ka JPG banata hai, taaki website fast rahe. */
async function preparePhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new ApiError("Ye photo khul nahi rahi. JPG ya PNG photo chunein.");
  });
  const side = Math.min(bitmap.width, bitmap.height);
  const size = Math.min(side, 1000);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new ApiError("Photo taiyaar nahi ho payi.");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, size, size);
  context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new ApiError("Photo taiyaar nahi ho payi.");
  return blob;
}

const message = (error: unknown) =>
  error instanceof ApiError ? error.message : "Server se connection nahi hua. 1 minute baad dobara try karein.";

function Login({ onLogin }: { onLogin: (key: string) => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api(password.trim(), "/admin/check");
      onLogin(password.trim());
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm py-16">
      <h1 className="mb-8 font-display text-3xl font-black uppercase italic">Admin Login</h1>
      <label className="block font-bold">
        Password
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
        />
      </label>
      {error && <p role="alert" className="mt-4 font-medium text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className={`${primaryButton} mt-6 w-full`}>
        {busy ? "Check ho raha hai…" : "Login"}
      </button>
    </form>
  );
}

function Panel({ adminKey, onLogout }: { adminKey: string; onLogout: () => void }) {
  const queryClient = useQueryClient();
  const { data, isLoading, error: loadError } = useListProducts();
  const products = [...((data ?? []) as AdminProduct[])].reverse();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [busy, setBusy] = useState("");
  const [status, setStatus] = useState<{ text: string; bad?: boolean } | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const imported = products.some((product) => product.slug);
  const brands = [...new Set([...catalogSnapshot.map((item) => item.brand), ...products.map((p) => p.brand)])].sort();

  useEffect(() => {
    if (!photo) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const refresh = () => queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });

  const run = async (label: string, task: () => Promise<string>) => {
    setBusy(label);
    setStatus(null);
    try {
      setStatus({ text: await task() });
    } catch (err) {
      setStatus({ text: message(err), bad: true });
    } finally {
      await refresh();
      setBusy("");
    }
  };

  const reset = () => {
    setDraft(EMPTY);
    setPhoto(null);
    setFileInputKey((n) => n + 1);
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!photo && !draft.imageUrl) {
      setStatus({ text: "Joote ki photo chunein.", bad: true });
      return;
    }
    void run("save", async () => {
      let imageUrl = draft.imageUrl;
      if (photo) {
        const body = await preparePhoto(photo);
        imageUrl = (await api<{ url: string }>(adminKey, "/images", { method: "POST", body, headers: { "content-type": "image/jpeg" } })).url;
      }
      const fields = {
        name: draft.name.trim(),
        brand: draft.brand.trim(),
        description: draft.description.trim(),
        isNewArrival: draft.isNewArrival,
        imageUrl,
        images: [],
      };
      if (draft.id) {
        await api(adminKey, `/products/${draft.id}`, { method: "PATCH", body: JSON.stringify(fields) });
      } else {
        await api(adminKey, "/products", {
          method: "POST",
          body: JSON.stringify({ ...fields, category: "sneakers", price: 0, sizes: [] }),
        });
      }
      reset();
      return `${fields.name} save ho gaya. Website par dikh raha hai.`;
    });
  };

  const importAll = () =>
    run("import", async () => {
      const existing = new Map(products.map((product) => [String(product.id), product]));
      // Ulta order: list ka pehla (sabse naya) joota sabse baad mein bane, taaki website par upar rahe.
      for (const item of [...catalogSnapshot].reverse()) {
        const fields = { name: item.name, brand: item.brand, imageUrl: item.image, images: [], isNewArrival: Boolean(item.isNew) };
        if (/^\d+$/.test(item.id)) {
          // Sirf purani photo wale rows; client ka apna badlav kabhi overwrite nahi hota.
          if (existing.get(item.id)?.imageUrl.startsWith("/api/assets/")) {
            await api(adminKey, `/products/${item.id}`, { method: "PATCH", body: JSON.stringify(fields) });
          }
        } else if (!products.some((product) => product.slug === item.id)) {
          await api(adminKey, "/products", {
            method: "POST",
            body: JSON.stringify({ ...fields, slug: item.id, category: "sneakers", price: 0, sizes: [] }),
          });
        }
      }
      return "Saare joote admin mein aa gaye. Ab inhe badal ya hata sakte ho.";
    });

  const remove = (product: AdminProduct) =>
    run(`delete-${product.id}`, async () => {
      await api(adminKey, `/products/${product.id}`, { method: "DELETE" });
      setConfirmId(null);
      if (draft.id === product.id) reset();
      return `${product.name} hata diya.`;
    });

  const edit = (product: AdminProduct) => {
    setDraft({
      id: product.id,
      name: product.name,
      brand: product.brand,
      description: product.description ?? "",
      isNewArrival: product.isNewArrival,
      imageUrl: product.imageUrl,
    });
    setPhoto(null);
    setFileInputKey((n) => n + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const missing = catalogSnapshot.filter((item) => !/^\d+$/.test(item.id) && !products.some((p) => p.slug === item.id)).length;
  const shownImage = preview || draft.imageUrl;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-black uppercase italic">Joote manage karein</h1>
        <button type="button" onClick={onLogout} className="min-h-11 px-2 font-bold underline underline-offset-4">
          Logout
        </button>
      </div>

      {status && (
        <p
          role={status.bad ? "alert" : "status"}
          className={`mb-6 border p-4 font-medium ${status.bad ? "border-red-700 text-red-700" : "border-green-700 text-green-800"}`}
        >
          {status.text}
        </p>
      )}

      <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr]">
        <form onSubmit={save} className="space-y-5 self-start border border-border p-5 sm:p-6">
          <h2 className="text-xl font-bold">{draft.id ? "Joota badlein" : "Naya joota add karein"}</h2>
          <label className="block font-bold">
            Photo
            <input
              key={fileInputKey}
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
              className="mt-2 block w-full text-sm font-normal file:mr-3 file:min-h-11 file:border-0 file:bg-primary file:px-4 file:font-bold file:text-primary-foreground"
            />
          </label>
          {shownImage && <img src={shownImage} alt="Chuni hui photo" className="aspect-square w-40 object-cover" />}
          <label className="block font-bold">
            Joote ka naam
            <input
              required
              maxLength={100}
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Jaise: Nike Dunk Low Black"
              className={inputClass}
            />
          </label>
          <label className="block font-bold">
            Brand
            <input
              required
              maxLength={50}
              list="admin-brands"
              value={draft.brand}
              onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
              className={inputClass}
            />
            <datalist id="admin-brands">{brands.map((brand) => <option key={brand} value={brand} />)}</datalist>
          </label>
          <label className="block font-bold">
            Jaankari <span className="font-normal text-muted-foreground">(zaroori nahi)</span>
            <textarea
              rows={3}
              maxLength={1000}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className={inputClass}
            />
          </label>
          <label className="flex min-h-11 items-center gap-3 font-bold">
            <input
              type="checkbox"
              checked={draft.isNewArrival}
              onChange={(e) => setDraft({ ...draft, isNewArrival: e.target.checked })}
              className="h-5 w-5 accent-black"
            />
            New Arrivals mein dikhayein
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={Boolean(busy)} className={primaryButton}>
              {busy === "save" ? "Save ho raha hai…" : "Save karein"}
            </button>
            {draft.id && (
              <button type="button" onClick={reset} className="min-h-12 px-4 font-bold underline underline-offset-4">
                Rehne dein
              </button>
            )}
          </div>
        </form>

        <section>
          <h2 className="mb-4 text-xl font-bold">Saare joote ({products.length})</h2>
          {!isLoading && !loadError && missing > 0 && (
            <div className="mb-6 bg-secondary p-5">
              <p className="mb-4">
                {imported
                  ? `Website ke ${missing} purane joote list mein nahi hain (hataye hue bhi isi mein gine hain). Import karne par wo wapas aa jayenge.`
                  : `Website ke ${missing} joote abhi yahan nahi hain. Ek baar import karein, phir unhe bhi yahin se badal ya hata sakte ho.`}
              </p>
              <button type="button" onClick={importAll} disabled={Boolean(busy)} className={primaryButton}>
                {busy === "import" ? "Import ho raha hai…" : imported ? "Purane joote wapas laayein" : "Website ke joote import karein"}
              </button>
            </div>
          )}
          {isLoading && <p className="text-muted-foreground">Server jaag raha hai, 30 second tak lag sakte hain…</p>}
          {loadError ? <p role="alert" className="text-red-700">List nahi khuli. Page refresh karein.</p> : null}
          <ul className="divide-y divide-border border-y border-border">
            {products.map((product) => (
              <li key={product.id} className="flex flex-wrap items-center gap-4 py-3">
                <img src={product.imageUrl} alt="" loading="lazy" className="h-16 w-16 shrink-0 object-cover" />
                <div className="min-w-0 flex-1 basis-40">
                  <p className="font-bold leading-snug">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {product.brand}
                    {product.isNewArrival ? ", New Arrival" : ""}
                  </p>
                </div>
                {confirmId === product.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={Boolean(busy)}
                      onClick={() => void remove(product)}
                      className="min-h-11 bg-red-700 px-4 font-bold text-white disabled:opacity-50"
                    >
                      Haan, hatao
                    </button>
                    <button type="button" onClick={() => setConfirmId(null)} className="min-h-11 px-3 font-bold">
                      Nahi
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => edit(product)} className="min-h-11 border border-border px-4 font-bold hover:border-primary">
                      Badlein
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(product.id)}
                      aria-label={`${product.name} hatayein`}
                      className="min-h-11 px-3 font-bold text-red-700"
                    >
                      Hatayein
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default function Admin() {
  const [adminKey, setAdminKey] = useState(() => {
    try {
      return sessionStorage.getItem(KEY_STORAGE) ?? "";
    } catch {
      return "";
    }
  });

  const update = useCallback((key: string) => {
    setAdminKey(key);
    try {
      if (key) sessionStorage.setItem(KEY_STORAGE, key);
      else sessionStorage.removeItem(KEY_STORAGE);
    } catch {
      // private mode: login sirf isi page tak rahega
    }
  }, []);

  return (
    <div className="container mx-auto min-h-[70vh] px-4 py-10 md:px-6 md:py-16">
      <Helmet>
        <title>Admin – Ozy Sneakers</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      {adminKey ? <Panel adminKey={adminKey} onLogout={() => update("")} /> : <Login onLogin={update} />}
    </div>
  );
}
