import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import './styles/globals.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          borderRadius: '12px',
          border: '1px solid #DCE2EC',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
      }}
    />
  </StrictMode>
)
