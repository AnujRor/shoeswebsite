import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import NotFound from '@/pages/not-found';
import { Redirect, Route, Switch, Router as WouterRouter, useLocation, useSearch } from 'wouter';
import { Shell } from './components/layout/Shell';
import { useEffect, lazy, Suspense } from 'react';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

// Pages — lazy loaded for code splitting
// Home eager: landing page hai, alag chunk ka extra network round-trip LCP slow karta tha
import Home from './pages/Home';
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const ShoesCategory = lazy(() => import('./pages/ShoesCategory'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Admin = lazy(() => import('./pages/Admin'));
const KaithalShoesShop = lazy(() => import('./pages/KaithalShoesShop'));

const queryClient = new QueryClient();

/** Purane /products aur /cart links ab Collection par jaate hain. */
function ToCollection() {
  const search = useSearch();
  return <Redirect to={search ? `/shoes?${search}` : '/shoes'} replace />;
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-12 h-12 border-4 border-primary border-t-accent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Shell>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/products" component={ToCollection} />
          <Route path="/products/:id" component={ProductDetail} />
          <Route path="/shoes" component={ShoesCategory} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/cart" component={ToCollection} />
          <Route path="/contact" component={Contact} />
          <Route path="/admin" component={Admin} />
          <Route path="/shoes-shop-kaithal" component={KaithalShoesShop} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Shell>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
