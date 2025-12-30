import React from 'react';
import { INTERIOR_FEATURES } from '../constants';

interface InteriorProps {
    onImageSelect: (img: string) => void;
}

export const Interior: React.FC<InteriorProps> = ({ onImageSelect }) => {
  return (
    <section id="interior" className="py-24 bg-jade-900 text-white relative">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
                Kiến Trúc <span className="text-gold-400 italic">Giao Hòa</span>
            </h2>
            <p className="text-jade-100 text-lg font-serif leading-relaxed">
                Mỗi góc nhỏ tại Sushi Tei AEON Mall Hải Phòng đều là một tác phẩm nghệ thuật sắp đặt, kể câu chuyện về thiên nhiên và văn hóa Nhật Bản.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
            {INTERIOR_FEATURES.map((feature, index) => (
                <div key={index} className="group cursor-pointer">
                    {feature.image && (
                    <div 
                        className="relative overflow-hidden h-96 mb-6 cursor-zoom-in"
                        onClick={() => onImageSelect(feature.image)} // Kích hoạt Lightbox khi click
                    >
                        <img 
                            src={feature.image} 
                            alt={feature.alt} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                        
                        {/* Number Index */}
                        <div className="absolute top-0 right-0 bg-gold-400/90 text-jade-900 w-12 h-12 flex items-center justify-center font-serif font-bold text-xl">
                            0{index + 1}
                        </div>
                    </div>
                    )}
                    <h3 className="font-serif text-2xl mb-3 text-gold-400 group-hover:text-white transition-colors">{feature.title}</h3>
                    <p className="text-jade-100 font-serif text-sm leading-relaxed border-l-2 border-gold-400 pl-4 opacity-90">
                        {feature.description}
                    </p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};