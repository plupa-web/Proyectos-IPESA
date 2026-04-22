import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import ErrorBoundary from '@/components/ErrorBoundary';

console.log('[Main] App initialization started...');

const rootElement = document.getElementById('root');
if (!rootElement) {
    console.error('[Main] CRITICAL ERROR: Root element not found!');
} else {
    try {
      const root = ReactDOM.createRoot(rootElement);
      root.render(
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      );
      console.log('[Main] App rendered to DOM.');
    } catch (error) {
      console.error('[Main] Error during render:', error);
    }
}