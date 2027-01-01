import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/noto-serif/400.css';
import '@fontsource/noto-serif/400-italic.css';
import '@fontsource/noto-serif/700.css';
import '@fontsource/noto-serif/700-italic.css';
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/500.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import App from './App.tsx';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp'));
const isAdminRoute = window.location.pathname.startsWith('/weare/admin/secure');

createRoot(document.getElementById('root')!).render(
  isAdminRoute ? (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#f9fafb] flex items-center justify-center font-sans text-[14px] text-[#667085]">
          Loading ATIRC Admin…
        </div>
      }
    >
      <AdminApp />
    </Suspense>
  ) : (
    <App />
  )
);
