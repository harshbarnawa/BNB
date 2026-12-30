import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import ServicesPage from './ServicesPage';
import ServiceDetailPage from './ServiceDetailPage';
import AdminLeadsPage from './AdminLeadsPage';
import GalleryPage from './GalleryPage';
import GalleryConceptPage from './GalleryConceptPage';
import PrivacyPage from './PrivacyPage';
import StorePage from './StorePage';
import AdminStorePage from './AdminStorePage';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:conceptId" element={<GalleryConceptPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/admin/store" element={<AdminStorePage />} />
        <Route path="/services/:category" element={<ServiceDetailPage />} />
        <Route path="/admin/leads" element={<AdminLeadsPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
