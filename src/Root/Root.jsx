import { useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet, useLocation } from 'react-router';
import { ScrollProgress } from '../Progress/Progress';
import Footer from '../Footer.jsx/Footer';

const Root = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='flex flex-col min-h-screen w-full'>

      <ScrollProgress className='fixed top-0 left-0 right-0 z-50 bg-[#0090FF]' />

      <header className='fixed top-0 left-0 right-0 z-100'>
        <Navbar />
      </header>

      <main className='flex-1  w-full'>
        <Outlet />
      </main>

      <footer className='w-full'>
        <Footer />
      </footer>

    </div>
  );
};

export default Root;