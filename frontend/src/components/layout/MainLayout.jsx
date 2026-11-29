import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollManager from '@/components/common/ScrollManager';
import FloatingActions from '@/components/common/FloatingActions';
import { LoadingState } from '@/components/common/States';

/** Shared shell for every page: navigation, content area, footer. */
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<LoadingState className="min-h-[70vh] pt-32" label="Preparing the page…" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
