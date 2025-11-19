import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { CartProvider } from './context/CartContext'
import { SearchProvider } from './context/SearchContext'


createRoot(document.getElementById('root')).render(
<React.StrictMode>
<CartProvider>
    <SearchProvider>
<App />
    </SearchProvider>
</CartProvider>
</React.StrictMode>
)