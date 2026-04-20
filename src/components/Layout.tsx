import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './common/Header';
import Footer from './common/Footer';
import AdmissionPopup from './common/AdmissionPopup';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <AdmissionPopup />
    </div>
  );
}
