import React from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { AppProvider } from '@/contexts/AppContext';
import AppRouter from '@/components/AppRouter';
import { Toaster } from '@/components/ui/toaster';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from '@/components/ErrorBoundary';

function App() {
  console.log('[App] Rendering App component...');
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <AuthProvider>
          <AppProvider>
            <Helmet>
              <title>Seguimiento logístico Ipesa</title>
              <meta name="description" content="Sistema de seguimiento logístico para operaciones de Picking, Despacho y Recepción" />
            </Helmet>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
              <AppRouter />
              <Toaster />
            </div>
          </AppProvider>
        </AuthProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;