import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

let root = document.getElementById('root')
let client = createRoot(root)

client.render(
 
    <App />
 
)
