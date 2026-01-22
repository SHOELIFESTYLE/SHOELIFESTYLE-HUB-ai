import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import StyleLab from './pages/StyleLab';
import StyleAssistant from './components/StyleAssistant';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-stone-200 selection:text-stone-900">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/style-lab" element={<StyleLab />} />
            <Route path="/brand-portal" element={<div className="pt-40 text-center font-serif text-2xl">Brand Portal Coming Soon (Phase 3)</div>} />
          </Routes>
        </main>
        
        <StyleAssistant />
        <Footer />
      </div>
    </Router>
  );
};

export default App;