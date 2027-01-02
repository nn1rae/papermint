import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './AppShell';
import { ensureInputTracker } from './components/useCardDialog';
import { ensureStampPerforations } from './engine/perforation';
import './styles/theme.css';
import './styles/papers.css';
import './styles/foils.css';
import './styles/stamps.css';
import './styles/objects.css';
import './styles/office-desk.css';
import './styles/window.css';

ensureInputTracker();
ensureStampPerforations();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
