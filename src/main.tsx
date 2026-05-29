import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './i18n';
import './styles/global.css';
import App from './App';
import { SoundProvider } from './context/SoundContext';
import { AnimationProvider } from './context/AnimationContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AnimationProvider>
        <SoundProvider>
          <App />
        </SoundProvider>
      </AnimationProvider>
    </BrowserRouter>
  </StrictMode>
);
