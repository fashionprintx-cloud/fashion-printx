import React from 'react';
import {
  createRouter,
  createRoute,
  createRootRoute,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MotivationalQuotes from './components/MotivationalQuotes';
import FeaturedProducts from './components/FeaturedProducts';
import AboutSection from './components/AboutSection';
import BannerSection from './components/BannerSection';
import Footer from './components/Footer';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';

const queryClient = new QueryClient();

// Layout component with shared Navbar/Footer
function Layout() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white overflow-x-hidden">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

// Homepage
function HomePage() {
  return (
    <main>
      <HeroSection />
      <MotivationalQuotes />
      <FeaturedProducts />
      <BannerSection />
      <AboutSection />
    </main>
  );
}

// Routes
const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$id',
  component: ProductPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

const routeTree = rootRoute.addChildren([indexRoute, productRoute, checkoutRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
