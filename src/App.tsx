import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { LoginView, RegisterView } from './views/AuthViews';
import { CartView } from './views/CartView';
import { CatalogView } from './views/CatalogView';
import { CheckoutView } from './views/CheckoutView';
import { HomeView } from './views/HomeView';
import { AboutView, ContactView } from './views/InfoViews';
import { OrdersView } from './views/OrdersView';
import { ProductDetailView } from './views/ProductDetailView';

function HarobaShell() {
  const { route } = useStore();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomeView />;
      case 'products':
        return (
          <CatalogView
            category={route.category}
            query={route.query}
            offersOnly={route.offersOnly}
          />
        );
      case 'product':
        return <ProductDetailView slug={route.slug} />;
      case 'cart':
        return <CartView />;
      case 'checkout':
        return <CheckoutView />;
      case 'orders':
        return <OrdersView />;
      case 'login':
        return <LoginView />;
      case 'register':
        return <RegisterView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FC] text-[#070B12]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HarobaShell />
    </StoreProvider>
  );
}
