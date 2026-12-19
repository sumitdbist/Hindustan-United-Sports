import '@fontsource-variable/inter-tight';
import './styles.css';
import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home.jsx';
import { SiteProvider } from './site.jsx';

const Drills = lazy(() => import('./Drills.jsx'));
const Admin = lazy(() => import('./admin/Admin.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SiteProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/drills" element={<Drills />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
      </SiteProvider>
    </BrowserRouter>
  </StrictMode>,
);
