import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import LMSDemo from './demos/LMSDemo.tsx';
import LabDemo from './demos/LabDemo.tsx';
import EvalAppDemo from './demos/EvalAppDemo.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/demo/lms" element={<LMSDemo />} />
        <Route path="/demo/lab" element={<LabDemo />} />
        <Route path="/demo/eval" element={<EvalAppDemo />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
