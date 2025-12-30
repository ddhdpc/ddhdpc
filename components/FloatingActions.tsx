import React, { useState, useEffect } from 'react';
import { Phone, CalendarCheck } from 'lucide-react';

const ZALO_LINK = "https://zalo.me/0799169418";

export const FloatingActions: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show only after scrolling past hero
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 w-full z-40 flex md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] animate-fade-in-up">
            <a 
                href="tel:0799169418"
                className="flex-1 bg-white text-jade-900 py-4 flex items-center justify-center space-x-2 font-bold uppercase text-sm border-t border-jade-100"
            >
                <Phone size={18} className="text-jade-900" />
                <span>Gọi Ngay</span>
            </a>
            <a 
                href={ZALO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex-1 bg-jade-900 text-gold-400 py-4 flex items-center justify-center space-x-2 font-bold uppercase text-sm"
            >
                <CalendarCheck size={18} className="text-gold-400" />
                <span>Đặt Bàn</span>
            </a>
        </div>
    );
};