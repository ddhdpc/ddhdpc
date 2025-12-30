import React from 'react';
import { ChevronDown } from 'lucide-react';
import { MENU_LINK } from '../constants';

interface HeroProps {
    onOpenGallery: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenGallery }) => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image: Interior with Bamboo and Lanterns */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488246796_986337913711593_3378428843918859865_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEWk_gBdFbgWcImdev0vTiXc54KmLR4QPFzngqYtHhA8YiEaI1jOAt6ti1ivduiyXbOu84j6rq-0PbhbvodVi4n&_nc_ohc=Fhhlcs1ZA7gQ7kNvwGh7oGv&_nc_oc=AdkgqLbOZWkurshuxkHMIvO7cck9a8LEFhD0zyVBMbcimZR5NYU_pqFSrZ_nTGJb6KE&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=eF560eZD9jkpx_Yo67q4eA&oh=00_AfnxamaVodT5CswyEzmsb45XezeZtdGo-uinKMgr8U7yIw&oe=695822D9" 
          alt="Sushi Tei AEON Mall Le Chan Interior" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay with green tint - adjusted for interior visibility while keeping text readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-jade-900/40 to-jade-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto transform translate-y-0 opacity-100 transition-all duration-1000">
        
        {/* Decorative "Red Sun" Circle behind text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 w-48 h-48 md:w-64 md:h-64 bg-red-700/80 rounded-full blur-[2px] -z-10 mix-blend-multiply opacity-90"></div>

        <div className="mb-6 inline-block relative">
            <h2 className="text-white text-xl md:text-3xl font-serif tracking-wide mb-2 drop-shadow-md">
              Dạo Bước <br className="md:hidden" /> Giữa Rừng Trúc
            </h2>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl text-gold-400 font-bold mb-8 leading-none drop-shadow-2xl tracking-tighter">
          KYOTO <br />
          <span className="text-white/90">ARASHIYAMA</span>
        </h1>

        <div className="relative inline-block py-6 px-4 md:px-12 border-t border-b border-white/30 backdrop-blur-sm bg-white/5">
            <p className="text-white text-sm md:text-lg tracking-[0.2em] uppercase font-bold">
              Dòng chảy thuận tự nhiên tại
            </p>
            <p className="text-gold-400 text-sm md:text-xl tracking-[0.15em] uppercase font-bold mt-2">
              Tầng 1 - AEON Mall Hải Phòng Lê Chân
            </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
            <button 
                onClick={(e) => { e.preventDefault(); onOpenGallery(); }}
                className="px-8 py-4 bg-jade-900/90 text-white border border-jade-500 hover:bg-jade-800 transition-all duration-300 uppercase tracking-wider text-sm font-bold shadow-lg backdrop-blur-sm"
            >
            Khám phá không gian
            </button>
            <a 
            href={MENU_LINK}
            target="_blank"
            rel="noopener noreferrer" 
            referrerPolicy="no-referrer"
            className="px-8 py-4 bg-white/10 text-white border border-white/40 hover:bg-gold-400 hover:border-gold-400 hover:text-jade-900 transition-all duration-300 uppercase tracking-wider text-sm font-bold shadow-lg backdrop-blur-sm"
            >
            Xem thực đơn
            </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10 text-white/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};