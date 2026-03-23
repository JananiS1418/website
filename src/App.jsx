import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CustomizerPage from './pages/CustomizerPage'
import CheckoutPage from './pages/CheckoutPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh">
        <Routes>
          <Route path="/" element={<CustomizerPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
