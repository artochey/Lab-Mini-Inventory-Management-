import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './pages/App'
import './index.css' // <-- บรรทัดนี้สำคัญมาก! เป็นตัวดึง Tailwind มาใช้
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)