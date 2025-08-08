import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Boton from './Boton'

import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //Es incomodo encerrarlo en un div porque se involucra en el html y puede molestar en la maquetacion-> uso fragment <></>
  <>
    {/* cualquier tipo de dato que no sea un string lo tengo que poner entre llaves */}
    <Boton numero={1}/>
    <Boton numero={2}/>
    <Boton numero={3}/>
    <Boton numero={4}/>
    <Boton numero={5}/>
    <Boton numero={6} nombre="Soy un componente"/>
  </>
  
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
