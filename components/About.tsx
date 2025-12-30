import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="intro" className="py-20 md:py-32 bg-stone-50 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <span className="text-jade-900 font-bold uppercase tracking-widest text-sm mb-2 block">
              Về Chúng Tôi
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-jade-900 mb-8 leading-snug">
              Tinh Hoa Ẩm Thực <br/>
              <span className="italic text-gold-600">Giữa Miền Xanh Thẳm</span>
            </h2>
            <p className="text-stone-600 mb-8 leading-relaxed text-lg font-serif tracking-wide mb-2 drop-shadow-md">Như một dòng chảy thuận tự nhiên, không gian Sushi Tei tại <strong>AEON MALL Hải Phòng Lê Chân</strong> lấy cảm hứng từ rừng trúc Kyoto Arashiyama mang đến cảm giác thư thái từ thiên nhiên.
            </p>
            <p className="text-stone-600 mb-8 leading-relaxed text-lg font-serif">
              Nội thất bài trí tinh tế với gỗ, tre và con đường lát sỏi tuyệt đẹp đưa thực khách dạo bước vào khu rừng trúc thưởng thức ẩm thực Nhật thanh nhã.
            </p>
            <div className="flex items-center justify-center lg:justify-start space-x-4">
              <span className="font-bold uppercase text-2xl text-jade-900">Sushi Tei</span>
            </div>
          </div>

          {/* Image Composition */}
          <div className="lg:w-1/2 relative flex justify-center">
             <div className="relative z-10 w-full rounded-sm overflow-hidden shadow-2xl">
                <img 
                    src="https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/488532943_986349637043754_8854773388258614330_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHPod18e-4spi2kaetqqm_bkBbIxubqSlaQFsjG5upKVkILJTV2ZgycccNM3Ape3Vd_ZtsigpXf8CHJA8vdvS9D&_nc_ohc=dxZq0qMcsPgQ7kNvwGboUOJ&_nc_oc=AdmMMeAgE8N7bJBs4lyM_zzw_x9pStxrD9ZC_T4gsNf6F5fjo7JiqalSiO2lkii-ZTY&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=Eq4yyJ86wj0NHlJCfm35jg&oh=00_AfkeQkrOUOC8AV0SUC24xU2KJLuNHgeJcmAtZ9WrvCq3LQ&oe=69581015" 
                    alt="Interior vibe" 
                    className="w-full h-full object-cover"
                />
             </div>
             {/* Decorative Background Element */}
             <div className="absolute -top-10 -right-10 w-full h-full border-2 border-gold-400 z-0 hidden md:block opacity-30"></div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-jade-900/10 rounded-full blur-2xl z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
};