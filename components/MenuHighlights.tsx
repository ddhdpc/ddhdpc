import React from 'react';
import { SIGNATURE_MENU, MENU_LINK } from '../constants';

interface MenuHighlightsProps {
    onImageSelect: (img: string) => void;
}

export const MenuHighlights: React.FC<MenuHighlightsProps> = ({ onImageSelect }) => {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
                <span className="text-jade-900 font-serif uppercase tracking-widest text-sm mb-2 block">
                    Thực Đơn
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-jade-900">
                    Hương Vị <span className="text-gold-600 italic">Thượng Hạng</span>
                </h2>
            </div>
            {/* Nút xem menu trên máy tính */}
            <a 
                href={MENU_LINK}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="hidden md:inline-block border-b border-jade-900 text-jade-900 pb-1 hover:text-gold-600 hover:border-gold-600 transition-colors uppercase text-sm tracking-widest mt-4 md:mt-0"
            >
                Xem toàn bộ thực đơn
            </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SIGNATURE_MENU.map((item, index) => (
                <div key={index} className="flex flex-col group">
                    <div 
                        className="relative h-64 overflow-hidden mb-6 bg-stone-100 cursor-zoom-in"
                        onClick={() => onImageSelect(item.image)} // Kích hoạt Lightbox khi click
                    >
                        <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {item.tag && (
                            <div className="absolute top-4 left-4 bg-jade-900 text-white text-xs uppercase px-3 py-1 tracking-wider">
                                {item.tag}
                            </div>
                        )}
                    </div>
                    <div className="flex justify-between items-baseline mb-2">
                        <h3 className="font-serif text-xl text-jade-900 group-hover:text-gold-600 transition-colors">{item.name}</h3>
                        <span className="font-bold text-gold-600 text-sm whitespace-nowrap ml-2">{item.price}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed font-serif line-clamp-2">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
        
        {/* Nút xem menu trên điện thoại */}
        <div className="text-center mt-12 md:hidden">
             <a 
                href={MENU_LINK}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="inline-block border border-jade-900 px-6 py-3 text-jade-900 hover:bg-jade-900 hover:text-white transition-colors uppercase text-sm tracking-widest"
             >
                Xem toàn bộ thực đơn
            </a>
        </div>
      </div>
    </section>
  );
};