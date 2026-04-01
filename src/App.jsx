import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={
          <div className="min-h-screen bg-black flex items-center justify-center text-white text-center p-8">
            <div>
              <div className="font-display text-8xl text-yellow-400 mb-4">404</div>
              <div className="font-heading text-2xl text-white mb-6 uppercase">Page Not Found</div>
              <a href="/" className="btn-primary inline-flex">Go Home</a>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}