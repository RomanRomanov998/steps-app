import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { StepsComponent } from './App'; // импортируем компонент

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <StepsComponent />
  </React.StrictMode>
);
