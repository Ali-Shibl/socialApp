import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify'
import TokenUserProvider from './Context/TokenContext'
import {QueryClient,QueryClientProvider,} from '@tanstack/react-query'

const queryClient = new QueryClient()


createRoot(document.getElementById('root')).render(
  <StrictMode>
        <QueryClientProvider client={queryClient}>

 <TokenUserProvider>

    <App />       

</TokenUserProvider>

     </QueryClientProvider>

     <ToastContainer/>

  </StrictMode>,
)
