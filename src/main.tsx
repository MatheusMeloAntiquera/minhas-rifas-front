import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App';
import { ClerkTokenBridge } from './components/ClerkTokenBridge';
import './index.css';

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error('VITE_CLERK_PUBLISHABLE_KEY não definida. Configure-a no .env.');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ClerkProvider publishableKey={publishableKey} afterSignOutUrl="/entrar">
        <ClerkTokenBridge>
          <App />
        </ClerkTokenBridge>
      </ClerkProvider>
    </BrowserRouter>
  </StrictMode>,
);
