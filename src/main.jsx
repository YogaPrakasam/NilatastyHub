import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Development tools message
if (import.meta.env.DEV) {
  console.log(
    '%c✨ Welcome to Nila Tasty Hub Development!',
    'color: #f59e0b; font-size: 16px; font-weight: bold;'
  );
  console.log(
    '%c🔧 For an enhanced development experience, install React DevTools:',
    'color: #3b82f6; font-size: 14px;'
  );
  console.log(
    '%c👉 https://reactjs.org/link/react-devtools',
    'color: #3b82f6; text-decoration: underline; font-size: 14px;'
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
