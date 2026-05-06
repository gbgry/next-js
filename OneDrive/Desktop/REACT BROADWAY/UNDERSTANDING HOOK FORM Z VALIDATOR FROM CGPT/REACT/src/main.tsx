import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginForm from './LoginForm.tsx';
import './css/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <LoginForm/>
  </StrictMode>,
)
