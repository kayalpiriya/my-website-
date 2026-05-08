// "use client";

// import { useState } from 'react'; 
// import Link from 'next/link'; 
// import Image from 'next/image';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="w-full bg-black relative z-[100] flex flex-col items-center">
      
//       {/* 1. மெயின் நேவ்பார் கண்டெய்னர் */}
//       <div className="w-[92%] xl:w-full xl:max-w-[1700px] mx-auto flex items-center justify-between h-[80px] xl:px-[120px] relative">
        
//         {/* லோகோ பகுதி */}
//         <div className="flex items-center gap-[10px] flex-shrink-0">
//           <div className="w-8 h-8 relative">
//             <Image 
//               src="/Vector.svg" 
//               alt="Logo" 
//               width={32} 
//               height={32}
//               priority 
//             />
//           </div>
//           <span className="text-white text-[22px] font-[500] whitespace-nowrap font-alexandria">
//             NeoFi
//           </span>
//         </div>

//         {/* டெஸ்க்டாப் லிங்க்குகள் */}
//         <div className="hidden xl:flex items-center gap-[40px]">
//           <Link href="/" className="text-[#E5E5E5] text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">Home</Link>
//           <Link href="#" className="text-[#999] text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">Features</Link>
//           <Link href="#" className="text-[#999] text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">Testimonial</Link>
//           <Link href="#" className="text-[#999] text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">FAQ</Link>
//         </div>

//         {/* டெஸ்க்டாப் பட்டன்கள் */}
//         <div className="hidden xl:flex items-center gap-[24px] flex-shrink-0">
//           <Link href="/login" className="text-white text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">Log in</Link>
//           <button 
//             style={{
//               display: 'flex', height: '40px', padding: '8px 24px', justifyContent: 'center', alignItems: 'center',
//               gap: '6px', borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000000', fontSize: '16px',
//               fontWeight: '400', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
//             }}
//             className="font-alexandria"
//           >
//             Try For Free
//           </button>
//         </div>

//         {/* மொபைல் மெனு ஐகான் */}
//         <div className="flex xl:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
//           <Image src="/Text input.svg" alt="Menu" width={24} height={24} />
//         </div>

//         {/* 2. மெனு (Compact Design - ஓரத்தில் முட்டாது, முழு திரையையும் மறைக்காது) */}
//         {isOpen && (
//           <div 
//             className="absolute top-[70px] right-0 w-fit min-w-[200px] bg-black xl:hidden flex flex-col items-end gap-[25px] pb-[40px] pt-[20px] px-6 rounded-bl-2xl z-[101]"
//           >
//             <Link href="/" className="text-[#E5E5E5] text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>Home</Link>
//             <Link href="#" className="text-[#999] text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>Features</Link>
//             <Link href="#" className="text-[#999] text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>Testimonial</Link>
//             <Link href="#" className="text-[#999] text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>FAQ</Link>
            
//             <Link href="/login" className="text-white text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>Log in</Link>
            
//             <button 
//               style={{
//                 padding: '12px 25px',
//                 borderRadius: '40px',
//                 backgroundColor: '#9DFF3A',
//                 color: '#000000',
//                 fontSize: '16px',
//                 fontWeight: '500',
//                 border: 'none',
//                 width: 'fit-content'
//               }}
//               className="font-alexandria"
//             >
//               Try For Free
//             </button>
//           </div>
//         )}
//       </div>

//     </nav>
//   );
// };

// export default Navbar;



"use client";

import { useState } from 'react'; 
import Link from 'next/link'; 
import Image from 'next/image';
import siteData from '../data/siteData.json';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const { navbar } = siteData;

  return (
    <nav className="w-full bg-black relative z-[100] flex flex-col items-center">
      
      <div className="w-[92%] xl:w-full xl:max-w-[1600px] mx-auto flex items-center justify-between h-[80px] xl:px-[120px] relative">
        
        <div className="flex items-center gap-[10px] flex-shrink-0">
          <div className="w-8 h-8 relative">
            <Image 
              src={navbar.logo.image} 
              alt="Logo" 
              width={32} 
              height={32}
              priority 
            />
          </div>
          <span className="text-white text-[22px] font-[500] whitespace-nowrap font-alexandria">
            {navbar.logo.text}
          </span>
        </div>

        <div className="hidden xl:flex items-center gap-[40px]">
          {navbar.navLinks.map((link) => (
            <Link 
              key={link.id} 
              href={link.href} 
              className={`${link.isActive ? 'text-[#E5E5E5]' : 'text-[#999]'} text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden xl:flex items-center gap-[24px] flex-shrink-0">
          <Link href={navbar.auth.login.href} className="text-white text-[16px] font-[400] no-underline whitespace-nowrap font-alexandria">
            {navbar.auth.login.label}
          </Link>
          <button 
            style={{
              display: 'flex', height: '40px', padding: '8px 24px', justifyContent: 'center', alignItems: 'center',
              gap: '6px', borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000000', fontSize: '16px',
              fontWeight: '400', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            }}
            className="font-alexandria"
          >
            {navbar.auth.cta.label}
          </button>
        </div>

        <div className="flex xl:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <Image src={navbar.icons.mobileMenu} alt="Menu" width={24} height={24} />
        </div>

        {isOpen && (
          <div 
            className="absolute top-[70px] right-0 w-fit min-w-[200px] bg-black xl:hidden flex flex-col items-end gap-[25px] pb-[40px] pt-[20px] px-6 rounded-bl-2xl z-[101]"
          >
            {navbar.navLinks.map((link) => (
              <Link 
                key={link.id} 
                href={link.href} 
                className={`${link.isActive ? 'text-[#E5E5E5]' : 'text-[#999]'} text-[18px] font-alexandria text-right whitespace-nowrap`} 
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            <Link href={navbar.auth.login.href} className="text-white text-[18px] font-alexandria text-right whitespace-nowrap" onClick={() => setIsOpen(false)}>
              {navbar.auth.login.label}
            </Link>
            
            <button 
              style={{
                padding: '12px 25px', borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000000',
                fontSize: '16px', fontWeight: '500', border: 'none', width: 'fit-content'
              }}
              className="font-alexandria"
            >
              {navbar.auth.cta.label}
            </button>
          </div>
        )}
      </div>

    </nav>
  );
};

export default Navbar;