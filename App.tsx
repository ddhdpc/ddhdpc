import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Interior } from './components/Interior';
import { MenuHighlights } from './components/MenuHighlights';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { X } from 'lucide-react';

function App() {
  // State quản lý modal đang mở: 'about' | 'gallery' | 'contact' | null
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  // State quản lý ảnh đang được xem phóng to (Lightbox Global)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative">
      <Navbar 
        activeModal={activeModal} 
        setActiveModal={setActiveModal} 
        onImageSelect={setSelectedImage} // Truyền hàm chọn ảnh xuống Navbar
      />
      <main>
        {/* Truyền hàm mở gallery xuống Hero */}
        <Hero onOpenGallery={() => setActiveModal('gallery')} />
        <About />
        
        {/* Truyền hàm chọn ảnh xuống Interior */}
        <Interior onImageSelect={setSelectedImage} />
        
        {/* Truyền hàm chọn ảnh xuống MenuHighlights */}
        <MenuHighlights onImageSelect={setSelectedImage} />
      </main>
      <Footer />
      <FloatingActions />

      {/* GLOBAL LIGHTBOX OVERLAY */}
      {selectedImage && (
        <div 
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 backdrop-blur-md animate-fade-in p-4"
            onClick={() => setSelectedImage(null)}
        >
            <button 
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors bg-white/10 rounded-full p-2 backdrop-blur-sm"
                onClick={() => setSelectedImage(null)}
            >
                <X size={32} />
            </button>
            <img 
                src={selectedImage} 
                alt="Full preview" 
                className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-sm"
                onClick={(e) => e.stopPropagation()} // Ngăn việc click vào ảnh làm đóng popup
            />
        </div>
      )}
    </div>
  );
}

export default App;