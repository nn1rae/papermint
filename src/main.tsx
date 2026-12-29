import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './AppShell';
import { ensureInputTracker } from './components/useCardDialog';
import './styles/theme.css';

ensureInputTracker();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
