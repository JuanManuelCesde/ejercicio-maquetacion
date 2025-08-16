import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import ComponenteUno from './components/ComponenteUno.jsx';
import ComponenteDos from './components/ComponenteDos.jsx';
import ComponenteTres from './components/ComponenteTres.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="layout">
      <ComponenteDos />   
      <div className="contenido">
        <ComponenteTres /> 
        <ComponenteUno />   
      </div>
    </div>
  </StrictMode>
);



