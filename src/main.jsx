// main.jsx
import './globalPolyfill.js'; // <-- IMPORTANTE, debe ser el primero

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CompraBoleto from "./CompraBoleto/CompraBoleto.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CompraBoleto />
  </StrictMode>,
)
