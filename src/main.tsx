import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/contexts/AuthContext'
import { AiCoachProvider } from '@/contexts/AiCoachContext'
import { AppRoutes } from '@/routes/AppRoutes'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AiCoachProvider>
          <AppRoutes />
        </AiCoachProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0d1628',
              color: '#f0f4ff',
              border: '1px solid #2a3550',
              fontFamily: '"DM Sans", sans-serif',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#00e096', secondary: '#0d1628' },
            },
            error: {
              iconTheme: { primary: '#ff1744', secondary: '#0d1628' },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
