import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "../node_modules/flowbite/dist/flowbite.min.js"
import "../node_modules/flowbite/dist/flowbite.min.css"
import { HeroUIProvider } from '@heroui/system'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      <App />
    </HeroUIProvider>
    
  </StrictMode>,
)
