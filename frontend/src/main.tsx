import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.scss';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
    // StrictMode - спец режим разработки React. Запускает компоненты дважды в dev-режиме, чтобы помочь поймать баги
  <StrictMode>
    <App />
  </StrictMode>
);
