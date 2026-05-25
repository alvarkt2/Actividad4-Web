import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";

import App from './App';

import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter } from 'react-router-dom';
import { LibrosProvider } from "./context/LibrosContext";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <LibrosProvider>
        <App />
      </LibrosProvider>
    </BrowserRouter>
  </React.StrictMode>
);