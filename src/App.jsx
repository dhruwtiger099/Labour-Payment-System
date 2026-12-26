import React, { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';

const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const VerificationPage = lazy(() => import('./pages/VerificationPage').then(m => ({ default: m.VerificationPage })));
const PaymentReportPage = lazy(() => import('./pages/PaymentReportPage').then(m => ({ default: m.PaymentReportPage })));
const WorkTrackerPage = lazy(() => import('./pages/WorkTrackerPage').then(m => ({ default: m.WorkTrackerPage })));
const AdministrationPage = lazy(() => import('./pages/AdministrationPage').then(m => ({ default: m.AdministrationPage })));
const ProductionPage = lazy(() => import('./pages/ProductionPage').then(m => ({ default: m.ProductionPage })));

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="login" element={<Navigate to="/" replace />} />
        <Route path="new-entry" element={<Navigate to="/" replace />} />
        <Route path="verification" element={<VerificationPage />} />
        <Route path="payment-report" element={<PaymentReportPage />} />
        <Route path="production" element={<ProductionPage />} />
        <Route path="approval" element={<Navigate to="/payment-report" replace />} />
        <Route path="payment" element={<Navigate to="/payment-report" replace />} />
        <Route path="tally" element={<Navigate to="/payment-report" replace />} />
        <Route path="tracker" element={<WorkTrackerPage />} />
        <Route path="reports" element={<Navigate to="/payment-report" replace />} />
        <Route path="reports/*" element={<Navigate to="/payment-report" replace />} />
        <Route path="admin" element={<AdministrationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
