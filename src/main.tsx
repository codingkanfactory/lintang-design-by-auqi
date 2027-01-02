import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import './tokens.css';
import './app.css';
import './motion.css';
import './dashboard.css';
import './notifications.css';
import './philosophy.css';
import { IconContext } from '@phosphor-icons/react';
import App from './App';
import { initThemeColor } from './theme-color';
initThemeColor();

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Standar ikon UI 2.7.1: Phosphor bold (round, sedikit tebal) sebagai
        default; fill untuk status, duotone untuk ilustrasi fungsional. */}
    <IconContext.Provider value={{ weight: 'bold' }}>
      <App />
    </IconContext.Provider>
  </React.StrictMode>,
);
