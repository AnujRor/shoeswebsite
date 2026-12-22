import { useMemo } from "react";
import { useListProducts } from "@workspace/api-client-react";
import { mergeCatalog, type CatalogItem } from "@/data/catalog";

/** Saare joote. Pehle website ki apni list, phir server ka data aate hi update. */
export function useCatalog(): { items: CatalogItem[]; isLoading: boolean } {
  const { data, isLoading } = useListProducts();
  const items = useMemo(() => mergeCatalog(data), [data]);
  return { items, isLoading };
}
