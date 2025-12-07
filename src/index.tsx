import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App/App';
// import 'urfu-ui-kit-vanilla/src/main.ts';
import "urfu-ui-kit-react/dist/style.css"
import './index.css'

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
