import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

// Link Zalo
const ZALO_LINK = "https://zalo.me/0799169418";

// Store Locations Data for Popup
const STORE_LOCATIONS = [
    {
        address: "26 Cao Thắng, Quận 03, TP. Hồ Chí Minh, Việt Nam",
        phone: "0896.889.770"
    },
    {
        address: "5A Nguyễn Thị Minh Khai, phường Bến Nghé, Quận 01, TP. Hồ Chí Minh, Việt Nam",
        phone: "0937.362.449"
    },
    {
        address: "40 Phùng Khắc Khoan, phường Đa Kao, Quận 01, TP. Hồ Chí Minh, Việt Nam",
        phone: "0937.120.077"
    },
    {
        address: "Tầng 1 TTTM AEON Mall Lê Chân - 10 Võ Nguyên Giáp, phường Lê Chân, TP. Hải Phòng, Việt Nam",
        phone: "0799.169.418"
    }
];

// CÁCH THÊM ẢNH:
// Bạn thay thế hoặc thêm các đường link ảnh vào dưới đây.
// Mỗi link để trong dấu ngoặc kép "", cách nhau bởi dấu phẩy.
const GALLERY_IMAGES = [
    "https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/536278060_1092224283122955_5666979309048944952_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH6OIS5lmXN6cDeI0_57A8zC71UF1r-NccLvVQXWv41xwDoEqXnU3j8gyLbiYH_z-a2UeKyTcpYQneds-ZwHMsx&_nc_ohc=uSC97qJO3rIQ7kNvwEwzjPU&_nc_oc=AdnsZobKY_z3LON-h7pTnMEhNq_yD2ZRknKnuVNVcr74QUPOiOki-dM7-vZA9BUa1UQ&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=m4pFarVQCJFg-LxdC_hyFA&oh=00_Afl3CDCk9OBRGeLKbM9RAvhObI8GlK7tqH2QyvXR-bOW3A&oe=695936DB",
    "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/536167882_1092224279789622_888972194010246156_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHmni00An0f0VV3raLWYQ0r40SASGBc-X3jRIBIYFz5ff6U4K8BtziKI2zWDd3xssau6NBKwn-Jkd7ei-zAX0Y1&_nc_ohc=jSN7IXwb3ygQ7kNvwH6I_XI&_nc_oc=AdnE3AHkktbXes7p3X2q_qxKQqYAmvwK46iFDPyJGrRlM5TD4wxa-LKUw2tiqEMm3mQ&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=XxohxBgbcd6oi4IF9XtozA&oh=00_AfluQTc5wPTdgBMaL0CbOADUBQ0MP13lgStoysP5Ym0Kbw&oe=695924D7",
    "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/536281680_1092224236456293_3816584102182185595_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHh3aHs6FH3pVGtQxr5MiUZDSApuyuDGHkNICm7K4MYef7kMVQZSmhlGdjhDJNoaRSQlOecla9EdYdoX3qWIhjz&_nc_ohc=JZ8GroN4bIMQ7kNvwH1ZwUJ&_nc_oc=Admgw8QviVM14xwVJq3-FqRSlUAAFN2vF7mFKytN8YTEcBYP4mdjswJhYh9OQUGqI10&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=qoCCt5crfMIsfzu6gSU-0g&oh=00_Afmm3x6V7A4LfdK43XLCHENpxAXVQPC9RrTNksaW83IFiw&oe=6959246B",
    "https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/536232812_1092224233122960_8097589677606037126_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFaxlnQLjIF885ryKVEK9oO1VVU698ks3vVVVTr3ySze6AQUYT-7BzRCRyQw0kq5dZBc6Cv07LpaAopoMcp3AnF&_nc_ohc=T5uFzD0xn38Q7kNvwG3N52_&_nc_oc=AdmLPWfKUJZkjiqVsy7lRbjCwUmDmnAoB_DfMaPN-CLNS-lU-ViFS7SnuLBy3e30lE4&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=uRtaXaWW_ZAJGvXPhaAMDQ&oh=00_AfnlK7eex69B4rJQ3JhKOc9RNiogF1PQLf35p0H6bPLsEQ&oe=69592BD2",
    "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/487780647_986632460348805_6419463315578270496_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGCnir8Qy2-EJr2IUmig2oc6GRRzXrKszXoZFHNesqzNX7JnGDazLdXNeXbDGIPaeU7xQCe0KRrzVu37rJq5mUO&_nc_ohc=faEcNees0t4Q7kNvwH0ImVw&_nc_oc=AdlMTH85jPuEoWnWvhsscXIjRsN4yVaDWAnAfTnLh2kKBN-Fwg2ormzOotAqNLa8LdQ&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=0RddUc_z3g00BdnIy9mRPg&oh=00_Afnrokls6TW7_N1fY3HiCKJOy4hi3TYXpHlQNg8PNtaN3A&oe=69595060",
    "https://scontent.fhph1-1.fna.fbcdn.net/v/t39.30808-6/488025325_986632463682138_6216238370502138686_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEh7_B-kOitEEDdjAoUuzI4qWT2i2NAzvqpZPaLY0DO-iY-l87EWRNtZl0o2Q6rXR4LetOW-eCIQIZ7R4P6Vwog&_nc_ohc=aI4o0PruQj4Q7kNvwEQiUI5&_nc_oc=Adkq5YWRlwybaOU8mxxHKOpPGvCTsELpPQwWBBx4oVtnZV8Y0WGO0gZxr7U5VqpFmkc&_nc_zt=23&_nc_ht=scontent.fhph1-1.fna&_nc_gid=zyMcmQYjKY_IHJS733-IYQ&oh=00_AfnjhRg8oS7t4GrLy1cEuAOL4sxQZXbEVzIhIh4PJ7P4Pw&oe=69594F72",
    "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/488508658_986349577043760_5333874589628636716_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG1k6Mr7s_L2WWM52L4D1RLljPdSySkxZyWM91LJKTFnHm3s64dm6P5D1myESPOMtzCGnvkDotWSrJiPCpUA1Br&_nc_ohc=02BRUUE5Gi8Q7kNvwHfyOxD&_nc_oc=Adl4z2604Z2sgqNxNGJfvGRld-_NywIs0AHX0_6WnLV8xULkJV-wd6jLfW8ITVRCaT8&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=lg4kVTeDoOB3vXaTXhZxAA&oh=00_AfkyvO1nfGnpUmwp_w5Lrn4pgL6lg9w2c4uqJT1OHqTBWg&oe=6959421B",
    "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/488572029_986349663710418_3842545520633479100_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFNftYZwU-vWn4VhSbDjIMfswsO71xhIYGzCw7vXGEhgUiR81X4KfKKrvC5VW02Yw7NeIwQG7fstb7lvReYdzHe&_nc_ohc=nyOABEY1YBUQ7kNvwFvlMhR&_nc_oc=AdlYzSdwSjWI842t796UkdjTjh0MiIke-2nWfqVO3rFBMLik1PF7Gc1P_tkLTNSiubc&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=q1DqKg3DOsAklnbZ0-JRkg&oh=00_AfkcE2YNSuigXanMB752mO2EgtLeJeH4S_uNLnq-zLflHA&oe=6959551F",
    "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488158723_986337460378305_3325955785821111621_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGAOzGtqC-ZoRRuf1bhcYLAi9hA0QqOvaiL2EDRCo69qKFIV21S1s0-pEBCIUbTssnFl5Q4GaxFPSfIyaVHTGgt&_nc_ohc=urBnty2wmWIQ7kNvwEcWcC3&_nc_oc=AdnbzOmlSgwjGOcRuhgvDE8BiYSedyepKPmNceYge4AIUI81XJ5495fbnUWW2PIx-sQ&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=c5tCSSUOf27itPnFC8I5Tw&oh=00_Afl3_mULUxMbb_aaLHb1EZoMoxrPB9s4-t5WZvOZG807PQ&oe=69593B7E",
    "https://scontent.fhph1-1.fna.fbcdn.net/v/t39.30808-6/488660738_986337440378307_4707004221010398007_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHLxCk6-PPtM0eob2X4vnIZo_Q9NKIw1nmj9D00ojDWeVQSkb1vcXGkEvQYqIP2goJTmeK_XEUr7KyTGRtCNTny&_nc_ohc=2bZ12QMpOzQQ7kNvwG4f2VI&_nc_oc=Adlqvv8DzSj2pxCTu7kIkWFCcaHBShh5LtH-isSSEGqDe8-i-gJlPSrUR_9qLtol1gA&_nc_zt=23&_nc_ht=scontent.fhph1-1.fna&_nc_gid=I7rUhFl73MqbeINV6DPyIg&oh=00_AfmbflPoT7n2ZPzfggF9nKEOboZRFTgBkemIQ8bOv1tDvA&oe=69593A4B",
    "https://scontent.fhph1-1.fna.fbcdn.net/v/t39.30808-6/488656483_986337447044973_3199800573711384709_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeF_CIRi6NrL399EZ-c0qLQAPXFPqnpnVZo9cU-qemdVmkBQXT50CmBttwI-2IHehN7-9s0OnPPKFMcTyyh4IUP-&_nc_ohc=o2eXxFJ5Aq8Q7kNvwGsTiVq&_nc_oc=AdnQuQlS0QAGHQZpyUNWx1fy44cxIoNRuJze1WKIRd3qd3J1fMb0ReBfoI8VCfbb21E&_nc_zt=23&_nc_ht=scontent.fhph1-1.fna&_nc_gid=nstpofxETVH-q3oTlnFjkA&oh=00_AfnnPOmWs_odVHWp6ePhsLnHq5vyaXS_69FgjUdUdZ9aQw&oe=69593FA3",
    "https://scontent.fhph2-1.fna.fbcdn.net/v/t39.30808-6/488257155_986337900378261_3595673761624634772_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHRgkM0JQ7dsqww4rskrIvj9YpYsY_LVG31ilixj8tUbWVcAAZcsQwLIoEp6zP_YI0RMcz-PFTx63gR1C5on9sZ&_nc_ohc=PyHemcSf0akQ7kNvwHnp2yX&_nc_oc=Admod9hE-xbohLLNczeLmlEfiOHjb8GKG0G1kGbLWkKJ7D0rzGRsudAjcHn0DapsLJU&_nc_zt=23&_nc_ht=scontent.fhph2-1.fna&_nc_gid=_ZlSic2J9o1Xjr-9_LuS5g&oh=00_Afk-Xxjxl_uRuc4RtCdzIQYtpEoSz0kqkaG-M8APeBUcmA&oe=6959222E",
    "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/487841748_986337807044937_3650500786794194981_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHaZ1klJifnO47q7Oh25BINvjnil-2C9z--OeKX7YL3PxCCG768B58vhdKJ2NtnWqWK-U74RxM6hMuICfgw6VDE&_nc_ohc=BdUJYg6B0QgQ7kNvwE-WDoP&_nc_oc=AdlNxiyotIhMqSOa0kyFWCgYyUHjZ2iA4Mr_iBrAJjtPFfzaVbDozJm82AnkiVjjdNI&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=ba-gPajQBgeEl00-tC3dng&oh=00_AflfgcZVoglZj3NblxFvcAHhQEIJSAi22bdwKaGz44-5Zg&oe=69593A0D",
    "https://scontent.fhph1-1.fna.fbcdn.net/v/t39.30808-6/487990496_986337920378259_3893940078996024785_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHzyHun5RqR4OADXyg-9QJh8Mwj5NMMtN3wzCPk0wy03e0sA11ApRqEPW8aQJEjPJF5Dxo0TcMUNaYdDv0tcIuH&_nc_ohc=lCEXKlibZocQ7kNvwH1qBSn&_nc_oc=AdmuMTzyLKGD6rOc5xr6Y-cOGw_YI_44YxD17NV7uUbNS6wbJiGz9kTRxgnoQxHhhfY&_nc_zt=23&_nc_ht=scontent.fhph1-1.fna&_nc_gid=wwfMBgIPDFW8EOd56sAK6A&oh=00_Afle2aYG6z39u_GZZhIwmxQu4-It29qLqSd9rzMU4mbjkA&oe=695926EC",
    "https://scontent.fhph1-3.fna.fbcdn.net/v/t39.30808-6/488255784_986337923711592_1116353908307058909_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEhh-2fo58dn77Zoiq5aghbcTIntZB3RGdxMie1kHdEZ5NcvnnO9154MN4Uq3ri_zlvPpW4e6_jrg76w_60B4DO&_nc_ohc=0nnLDXi2eVEQ7kNvwEOVQDA&_nc_oc=AdnBVa0HxXwKLxTDwHXn5Z2JKeVmHPWmDidx64dIQyzwdmIyNdQtjUMs3syOrAIKMpA&_nc_zt=23&_nc_ht=scontent.fhph1-3.fna&_nc_gid=n2gO3FViEgknkwt0Ks0_0w&oh=00_Afl4Y9vcqSp_QbyRmca1vp8ImgPAadPJorY-p34x6kwawQ&oe=69593E7F",
    "https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488484501_986337703711614_8813690968019359276_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeEv4UF-FU4uyeQTzQfm6xJI-prm9-weaPL6mub37B5o8oz5Hq75R0fal81sMT2x9_OV9IJ-5PZjgKvnQOSmSebU&_nc_ohc=37C-YH1t3JIQ7kNvwGXEQKH&_nc_oc=Adkls0rToXpChb2rAKB6BRX0czOQcCHRSIxGFvyrxAwrnmXSI71crtqWAxDn6mSUhXY&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=AzwzCas6oH0G4e2F4xE9Vw&oh=00_AfkORCGIqXxblNdwJVUL9Yw3I6SdBez8LOqzIM8684lYcw&oe=6959302C",
];

interface NavbarProps {
    activeModal: string | null;
    setActiveModal: (modal: string | null) => void;
    onImageSelect: (img: string | null) => void; // Thêm prop để báo ảnh được chọn
}

export const Navbar: React.FC<NavbarProps> = ({ activeModal, setActiveModal, onImageSelect }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    if (label === "Liên hệ") {
      e.preventDefault();
      setActiveModal('contact');
      setIsMobileMenuOpen(false);
    } else if (label === "Giới thiệu") {
      e.preventDefault();
      setActiveModal('about');
      setIsMobileMenuOpen(false);
    } else if (label === "Không gian") {
      e.preventDefault();
      setActiveModal('gallery');
      setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveModal(null); // Đóng tất cả modal
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Cuộn lên đầu trang
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-jade-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#" 
            onClick={handleLogoClick}
            className="flex flex-col items-center group"
          >
            <div className={`font-serif text-2xl md:text-3xl font-bold tracking-widest uppercase transition-colors ${isScrolled ? 'text-white' : 'text-jade-900 md:text-white'}`}>
              Sushi Tei
            </div>
            <span className={`text-[10px] tracking-[0.2em] uppercase ${isScrolled ? 'text-gold-400' : 'text-jade-900 md:text-gold-400'}`}>
              A Good Deal of Sushi
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                target={item.target}
                rel={item.target === '_blank' ? "noopener noreferrer" : undefined}
                referrerPolicy={item.target === '_blank' ? "no-referrer" : undefined}
                onClick={(e) => handleNavClick(e, item.label)}
                className={`text-sm uppercase tracking-widest font-medium hover:text-gold-400 transition-colors cursor-pointer ${
                  isScrolled ? 'text-white' : 'text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={ZALO_LINK}
              target="_blank"
              rel="noopener noreferrer" 
              referrerPolicy="no-referrer"
              className="px-6 py-2 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-white transition-all duration-300 rounded-sm text-sm uppercase tracking-wider"
            >
              Đặt Bàn
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-white' : 'text-jade-900'} size={28} />
            ) : (
              <Menu className={isScrolled ? 'text-white' : 'text-jade-900'} size={28} />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-jade-900 text-white shadow-xl md:hidden flex flex-col items-center py-8 space-y-6 animate-fade-in-down">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                target={item.target}
                rel={item.target === '_blank' ? "noopener noreferrer" : undefined}
                referrerPolicy={item.target === '_blank' ? "no-referrer" : undefined}
                onClick={(e) => handleNavClick(e, item.label)}
                className="text-lg uppercase tracking-widest hover:text-gold-400 cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <a 
              href="tel:0799169418" 
              className="mt-4 px-8 py-3 bg-gold-400 text-jade-900 font-bold uppercase tracking-wider rounded-sm"
            >
              Gọi Hotline
            </a>
          </div>
        )}
      </nav>

      {/* About Modal (Giới Thiệu) */}
      {activeModal === 'about' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
           {/* Backdrop */}
           <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveModal(null)}
          ></div>

          {/* Modal Content */}
          <div className="bg-white relative z-10 w-full max-w-5xl rounded-sm shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] flex flex-col">
             {/* Header */}
             <div className="bg-jade-900 p-6 flex justify-between items-center shrink-0">
              <h3 className="text-white font-serif text-2xl md:text-3xl">VỀ SUSHI TEI</h3>
              <button 
                onClick={() => setActiveModal(null)} 
                className="text-white/80 hover:text-gold-400 transition-colors p-1"
              >
                <X size={28} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto custom-scrollbar">
                
                {/* SECTION 1: LỊCH SỬ & GIẢI THƯỞNG */}
                <div className="flex flex-col md:flex-row border-b border-stone-100">
                    <div className="p-6 md:p-10 md:w-1/2">
                        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-jade-900 mb-6 leading-tight font-bold uppercase">
                            Nghệ thuật ẩm thực Sushi <br/>
                            <span className="text-gold-600">Tuyệt đỉnh quốc tế</span>
                        </h2>
                        <p className="text-stone-600 mb-6 leading-relaxed text-base md:text-lg font-serif text-justify">
                            Xuất hiện lần đầu vào năm 1994, Sushi Tei là thương hiệu nhà hàng Nhật Bản truyền thống nổi tiếng với các món sushi tươi ngon. Với sự đầu tư chỉn chu về chất lượng dịch vụ, Sushi Tei nhanh chóng có mặt trên 9 quốc gia với hơn 80 nhà hàng trên toàn thế giới. Không chỉ gây ấn tượng bởi hệ thống nhà hàng rộng khắp, Sushi Tei còn chinh phục giới chuyên môn ẩm thực với các giải thưởng danh giá như TOP 12 RAS Business Excellence Award 2007, Epicurean Star Award Singapore 2012, Top 10 ASEAN Brand Awards 2019,...
                        </p>
                        <p className="text-stone-600 leading-relaxed text-base md:text-lg font-serif text-justify">
                            Cập bến tại Việt Nam vào năm 2015, Sushi Tei sớm chiếm được cảm tình của các tín đồ ẩm thực Nhật Bản tại đây bằng trải nghiệm ẩm thực độc đáo theo tiêu chuẩn quốc tế.
                        </p>
                    </div>
                    <div className="md:w-1/2 bg-stone-100 h-64 md:h-auto min-h-[350px] flex items-center justify-center p-12">
                        <img 
                            src="https://theme.hstatic.net/1000303434/1000685893/14/logo.png?v=814" 
                            alt="Sushi Tei Logo" 
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* SECTION 2: KHÔNG GIAN (Mới) */}
                <div className="flex flex-col md:flex-row bg-stone-50">
                     {/* Image Left on Desktop to alternate layout */}
                    <div className="md:w-1/2 bg-stone-100 h-64 md:h-auto min-h-[350px] order-2 md:order-1">
                        <img 
                            src="https://scontent.fhph1-2.fna.fbcdn.net/v/t39.30808-6/488076318_986375427041175_6973320908422755764_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEDn1slZ3BzhXO1g3geyyWzuS_0CFsTPHu5L_QIWxM8e22dWcQa-nv5Bt7Uf1UtAgOPQEDvzbpH4AD7o2erjTRm&_nc_ohc=DY9rxH4QqKEQ7kNvwHwajMz&_nc_oc=AdmxLgFXlDHC1veAxUZ9I3_FAdyUjTaN05PJyiMnOJrQhV8A8M4QCA8UT1kwzPiSOcw&_nc_zt=23&_nc_ht=scontent.fhph1-2.fna&_nc_gid=qM_V7PhjBaMWVU9q0rPJ4A&oh=00_AfndMJIHG7eaO_UzLRrHJmN3vwgtkbhb1tRHQpUig2V-9g&oe=69581D12" 
                            alt="Sushi Tei Interior" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-6 md:p-10 md:w-1/2 order-1 md:order-2 flex flex-col justify-center">
                        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-jade-900 mb-6 leading-tight font-bold uppercase">
                            Không gian ấm cúng, <br/>
                            Tinh tế & Sang trọng
                        </h2>
                        <p className="text-stone-600 leading-relaxed text-base md:text-lg font-serif text-justify">
                            Sushi Tei chú trọng không gian thoải mái, ấm cúng, hiện đại phù hợp với văn hóa và thói quen ăn uống bản địa, giúp khách hàng thưởng thức ẩm thực một cách trọn vẹn nhất. Không gian được thiết kế hòa nhã, tinh tế cùng với sức chứa lên đến 200 khách. Chúng tôi cũng chú trọng đa dạng hóa từng khu vực không gian mở, khu vực phòng riêng VIP hay phòng tatami phù hợp với nhu cầu của từng đối tượng khách hàng.
                        </p>
                    </div>
                </div>

            </div>

            {/* Footer of modal */}
            <div className="bg-stone-50 p-4 text-center border-t border-stone-100 shrink-0">
               <p className="text-jade-900 font-bold uppercase text-sm tracking-widest">A Good Deal of Sushi</p>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal (Không Gian) */}
      {activeModal === 'gallery' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveModal(null)}
          ></div>
          
          {/* Modal Content */}
          <div className="bg-transparent relative z-10 w-full max-w-6xl animate-fade-in-up max-h-[95vh] flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 px-2">
              <h3 className="text-white font-serif text-2xl md:text-3xl drop-shadow-md">Không Gian Nhà Hàng</h3>
              <button 
                onClick={() => setActiveModal(null)} 
                className="text-white hover:text-gold-400 transition-colors bg-black/20 rounded-full p-2 backdrop-blur-sm"
              >
                <X size={32} />
              </button>
            </div>

            {/* Scrollable Grid */}
            <div className="overflow-y-auto custom-scrollbar rounded-sm shadow-2xl bg-black/50 p-1 md:p-4 backdrop-blur-md">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-2 md:gap-4 min-h-[200px] flex items-center justify-center">
                    {GALLERY_IMAGES.length > 0 ? (
                        GALLERY_IMAGES.map((img, index) => (
                            <div 
                                key={index} 
                                className="aspect-[4/3] group relative overflow-hidden rounded-sm cursor-zoom-in"
                                onClick={() => onImageSelect(img)} // Gọi hàm từ props
                            >
                                <img 
                                    src={img} 
                                    alt={`Sushi Tei Interior ${index + 1}`} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center text-white/60 py-20 font-serif italic">
                            Hình ảnh đang được cập nhật...
                        </div>
                    )}
                </div>
            </div>
            
            {/* Footer of modal */}
            <div className="text-center mt-4">
               <p className="text-white/70 text-sm italic font-serif">Chạm vào thiên nhiên, tận hưởng ẩm thực</p>
            </div>
          </div>
        </div>
      )}

      {/* Store List Modal (Liên Hệ) */}
      {activeModal === 'contact' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveModal(null)}
          ></div>
          
          {/* Modal Content */}
          <div className="bg-white relative z-10 w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-jade-900 p-6 flex justify-between items-center sticky top-0 z-20">
              <h3 className="text-white font-serif text-2xl md:text-3xl">Danh sách cửa hàng</h3>
              <button 
                onClick={() => setActiveModal(null)} 
                className="text-white/80 hover:text-gold-400 transition-colors p-1"
              >
                <X size={28} />
              </button>
            </div>

            {/* List */}
            <div className="p-6 md:p-8 space-y-8">
              {STORE_LOCATIONS.map((store, index) => (
                <div key={index} className="flex flex-col space-y-3 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                   <div className="flex items-start gap-4">
                      <div className="bg-jade-50 p-2 rounded-full shrink-0">
                        <MapPin className="text-jade-900" size={24} />
                      </div>
                      <div>
                        <p className="font-serif text-lg md:text-xl text-jade-950 leading-snug mb-2">
                          {store.address}
                        </p>
                        {store.phone && (
                           <div className="flex items-center gap-2 text-stone-600">
                               <Phone size={16} className="text-gold-600" />
                               <a href={`tel:${store.phone.replace(/\./g, '')}`} className="font-sans font-bold hover:text-gold-600 transition-colors">
                                   {store.phone}
                               </a>
                           </div>
                        )}
                      </div>
                   </div>
                </div>
              ))}
            </div>
            
            {/* Footer of modal */}
            <div className="bg-stone-50 p-4 text-center border-t border-stone-100">
               <p className="text-stone-400 text-sm italic font-serif">Hân hạnh được phục vụ quý khách</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};