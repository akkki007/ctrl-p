import type { ComponentType } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import Templates from './pages/Templates';
import TemplateDetail from './pages/TemplateDetail';
import MyDiaries from './pages/MyDiaries';
import Cart from './pages/Cart';
import OrderPlaced from './pages/OrderPlaced';
import NotFound from './pages/NotFound';
import CreateLayout from './pages/create/CreateLayout';
import Upload from './pages/create/Upload';
import RouteError from './pages/RouteError';

const lazyPage = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

/** Shown while a lazy page loads on a direct visit, instead of a blank screen. */
const PageLoading = () => (
  <div className="create__state" style={{ minHeight: 'var(--screen-h)' }}><span className="loader" role="status" aria-label="Loading page" /></div>
);

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    HydrateFallback: PageLoading,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: 'templates', element: <Templates /> },
      { path: 'templates/:slug', element: <TemplateDetail /> },
      { path: 'diaries', element: <MyDiaries /> },
      { path: 'cart', element: <Cart /> },
      { path: 'account', lazy: lazyPage(() => import('./pages/Account')) },
      { path: 'checkout', lazy: lazyPage(() => import('./pages/Checkout')) },
      { path: 'order/:orderId', element: <OrderPlaced /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    // Staff only: a separate lazy bundle, never linked from the storefront.
    path: 'admin/*',
    HydrateFallback: PageLoading,
    lazy: lazyPage(() => import('./admin/AdminApp')),
    errorElement: <RouteError />,
  },
  {
    path: 'create/:projectId',
    element: <CreateLayout />,
    HydrateFallback: PageLoading,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Navigate to="photos" replace /> },
      { path: 'photos', element: <Upload /> },
      { path: 'design', lazy: lazyPage(() => import('./pages/create/Design')) },
      { path: 'preview', lazy: lazyPage(() => import('./pages/create/Preview')) },
      { path: 'order', lazy: lazyPage(() => import('./pages/create/OrderOptions')) },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
