import '../src/styles/index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/App.tsx';
import { AppProviders } from './app/providers.tsx';
import { AppErrorBoundary } from './components/errors/AppErrorBoundary.tsx';
import { registerGlobalErrorHandlers } from './app/global-errors.ts';
import { env } from './config/env.ts';

async function enableMocking() {
  if (!env.VITE_ENABLE_MOCK_API) {
    return;
  }

  const { worker } = await import('./mocks/browser.ts');

  await worker.start({
    onUnhandledFrame: 'warn',
  });
}

async function bootstrap() {
  await enableMocking();

  registerGlobalErrorHandlers();

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppErrorBoundary>
        <AppProviders>
          <App />
        </AppProviders>
      </AppErrorBoundary>
    </StrictMode>,
  );
}

bootstrap().catch((error) => {
  console.error('Application initialization failed:', error);
});
