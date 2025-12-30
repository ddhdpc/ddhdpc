import React from 'react';
import { CONTACT_INFO, GOOGLE_MAPS_LINK } from '../constants';
import { Facebook, Phone, MessageCircle } from 'lucide-react';

// Link Zalo Official Account / Personal
const ZALO_LINK = "https://zalo.me/0799169418";
// Link Google Review (Direct)
const GOOGLE_REVIEW_LINK = "https://search.google.com/local/writereview?placeid=ChIJzTXL04lxSjERa1Zw2fhb2iQ";

// Custom Zalo Icon SVG Component
const ZaloIcon = ({ size = 28, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    stroke="currentColor"
    strokeWidth="6"
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    {/* Squircle shape */}
    <rect x="5" y="5" width="90" height="90" rx="20" ry="20" />
    {/* Text "Zalo" stylized */}
    <text 
      x="50" 
      y="62" 
      textAnchor="middle" 
      fontSize="36" 
      fill="currentColor" 
      stroke="none"
      fontWeight="900" 
      style={{ fontFamily: 'sans-serif' }}
    >
      Zalo
    </text>
  </svg>
);

// Custom Google Icon SVG Component
const GoogleIcon = ({ size = 28, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
     <path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-jade-950 text-white pt-20 pb-8 border-t-4 border-gold-400">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-3xl mb-8">Liên Hệ & Đặt Bàn</h2>
            <div className="space-y-6">
                {CONTACT_INFO.map((info, index) => {
                    // Kiểm tra nếu là link web (http/https) thì mở tab mới
                    const isExternal = info.href?.startsWith('http');
                    
                    return (
                        <div key={index} className="flex items-start space-x-4">
                            <div className="p-2 bg-jade-800 rounded-full shrink-0">
                                <info.icon size={20} className="text-gold-400" />
                            </div>
                            <div>
                                {info.href ? (
                                    <a 
                                        href={info.href} 
                                        target={isExternal ? "_blank" : undefined}
                                        rel={isExternal ? "noopener noreferrer" : undefined}
                                        referrerPolicy={isExternal ? "no-referrer" : undefined}
                                        className="hover:text-gold-400 transition-colors block text-lg font-light font-serif"
                                    >
                                        {info.text}
                                    </a>
                                ) : (
                                    <span className="block text-lg font-light font-serif">{info.text}</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-10 flex items-center space-x-6">
                <a 
                    href="https://www.facebook.com/SushiTeiVietnam" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    referrerPolicy="no-referrer"
                    className="text-white hover:text-gold-400 transition-colors" 
                    title="Facebook"
                >
                    <Facebook size={28} />
                </a>
                
                {/* Zalo Icon with Contact Card Popup */}
                <div className="relative group">
                    <button 
                        className="text-white hover:text-gold-400 transition-colors block focus:outline-none" 
                        title="Chat Zalo"
                        aria-label="Liên hệ Zalo"
                    >
                        <ZaloIcon size={32} />
                    </button>
                    {/* Zalo Contact Card Popup */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 hidden group-hover:block group-focus:block w-72 z-50 animate-fade-in-up">
                        <div className="bg-white p-5 rounded-2xl shadow-2xl relative">
                            {/* Card Header */}
                            <div className="flex items-center gap-4 mb-4">
                                {/* Simulated Logo Avatar */}
                                <div className="w-14 h-14 rounded-full bg-jade-900 flex items-center justify-center shrink-0 border border-stone-200">
                                    <div className="text-center leading-none">
                                        <span className="block text-[8px] text-gold-400 font-serif tracking-widest">SUSHI</span>
                                        <span className="block text-[14px] text-white font-serif font-bold tracking-wider">TEI</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-stone-900 font-bold text-lg leading-tight">Sushi Tei Hải Phòng</h3>
                                    <p className="text-stone-500 text-sm">Liên hệ</p>
                                </div>
                            </div>
                            
                            {/* Action Button */}
                            <a 
                                href={ZALO_LINK} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                referrerPolicy="no-referrer"
                                className="flex items-center justify-center gap-2 w-full bg-[#0068FF] hover:bg-[#0054cc] text-white font-semibold py-2.5 rounded-lg transition-colors"
                            >
                                <MessageCircle size={20} fill="currentColor" className="text-white" />
                                <span>Nhắn tin</span>
                            </a>

                            {/* Arrow Pointer */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                {/* Phone Icon with Number Popup */}
                <div className="relative group">
                    <button className="text-white hover:text-gold-400 transition-colors block focus:outline-none" title="Hotline">
                        <Phone size={28} />
                    </button>
                    {/* Number Popup */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 hidden group-hover:block group-focus:block w-max z-50 animate-fade-in-up">
                        <div className="bg-white px-4 py-2 rounded-lg shadow-2xl relative">
                            <a href="tel:0799169418" className="text-jade-900 font-serif font-bold text-lg hover:text-gold-600 transition-colors whitespace-nowrap">
                                0799 169 418
                            </a>
                            {/* Arrow Pointer */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                        </div>
                    </div>
                </div>

                {/* Google Icon - Opens Review Link */}
                <a 
                    href={GOOGLE_REVIEW_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    referrerPolicy="no-referrer"
                    className="text-white hover:text-gold-400 transition-colors block" 
                    title="Đánh giá trên Google"
                >
                    <GoogleIcon size={28} />
                </a>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-full min-h-[300px] w-full bg-stone-200 rounded-sm relative overflow-hidden group">
            {/* Imitating a map integration */}
             <img 
                src="https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/487780647_986632460348805_6419463315578270496_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGCnir8Qy2-EJr2IUmig2oc6GRRzXrKszXoZFHNesqzNX7JnGDazLdXNeXbDGIPaeU7xQCe0KRrzVu37rJq5mUO&_nc_ohc=9jrmPaIRcnkQ7kNvwFhArqK&_nc_oc=AdmfX-OqORsM2YIsldcxuk9DkqJMTZ3O-K7qicsK5ON66cLnMxJ8RLuw38vVN4LD_5k&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=0oEGgO1N1S2SdMAZYpRgRw&oh=00_AfmeHf6hhLml-7XM1smCH4hnDvRLze2Rn_fAAw6FfsWuPQ&oe=69583720" 
                alt="Map location" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                 <a 
                    href={GOOGLE_MAPS_LINK}
                    target="_blank" 
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    className="bg-white/90 backdrop-blur text-jade-900 px-6 py-3 font-serif bold uppercase tracking-wider hover:bg-gold-400 hover:text-white transition-colors shadow-lg"
                 >
                     Xem bản đồ
                 </a>
             </div>
          </div>

        </div>

        <div className="border-t border-jade-800 pt-8 text-center text-jade-100/60 text-sm font-light">
            <p>&copy; {new Date().getFullYear()} Sushi Tei Vietnam. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};