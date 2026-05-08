// "use client";

// import Image from 'next/image';

// const Hero = () => {
//   return (
//     <section className="hero-section w-full bg-black flex justify-center overflow-hidden min-h-[800px] md:min-h-fit lg:min-h-[800px]">
      
//       {/* 
//          pt-[140px]: iPhone
//          lg:pt-[100px]: Desktop
//       */}
//       <div className="hero-container w-[90%] md:w-[95%] lg:w-[1650px] flex flex-col md:flex-row items-center justify-center md:justify-between pt-[140px] lg:pt-[100px] pb-[60px] md:pb-[40px] md:px-[40px] gap-[32px] md:gap-5 lg:gap-20">
        
//         {/* Left Side: Content */}
//         <div className="flex flex-col items-center md:items-start gap-[32px] md:gap-[40px] z-20 w-full md:w-auto">
          
//           <div className="flex flex-col items-center md:items-start gap-[16px] md:gap-[24px] w-full">
            
//             <div 
//               style={{ 
//                 display: 'flex', padding: '10px 12px', justifyContent: 'center', alignItems: 'center', gap: '8px',
//                 borderRadius: '24px', border: '1px solid #4D4D4D', backdropFilter: 'blur(20px)', backgroundColor: 'rgba(255,255,255,0.05)'
//               }}
//             >
//               <div style={{ width: '9px', height: '9px', backgroundColor: '#9DFF3A', borderRadius: '50%', aspectRatio: '1/1' }} className="flex-shrink-0 shadow-[0_0_10px_#9DFF3A]" />
//               <span className="text-[#9DFF3A] font-alexandria text-[14px] font-[400] uppercase tracking-wider">
//                 Decentralised
//               </span>
//             </div>

//             <h1 className="hero-h1 w-full md:w-[480px] lg:w-[661px] text-[#E5E5E5] font-alexandria text-[40px] md:text-[48px] lg:text-[64px] font-[500] lg:font-[700] leading-[120%] text-center md:text-left capitalize m-0">
//               Revolutionizing <br /> Web3 Finance
//             </h1>

//             <p className="hero-p w-full max-w-[385px] md:max-w-[420px] lg:max-w-none lg:w-[583px] text-[#999] font-alexandria text-[16px] md:font-inter md:text-[18px] lg:text-[20px] font-[400] leading-[1.5] md:leading-[140%] text-center md:text-left m-0 tracking-tight">
//               Secure, scalable, and decentralized solutions for your digital assets—experience the future of financial freedom.
//             </p>
//           </div>

//           <div className="flex flex-col md:flex-row items-center gap-[20px] md:gap-[24px]">
//             <button 
//               style={{
//                 display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
//                 borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000', border: 'none', outline: 'none', 
//                 cursor: 'pointer', fontSize: '18px'
//               }}
//               className="font-alexandria whitespace-nowrap w-fit" 
//             >
//               Get Started
//             </button>

//             <button 
//               style={{
//                 display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
//                 borderRadius: '40px', border: '1.5px solid #4D4D4D', backgroundColor: 'transparent', 
//                 color: '#E5E5E5', cursor: 'pointer', fontSize: '18px'
//               }}
//               className="font-alexandria whitespace-nowrap w-fit"
//             >
//               <Image src="/mdi_play.svg" alt="Play" width={24} height={24} />
//               Watch video
//             </button>
//           </div>
//         </div>

//         {/* Right Side: Hero Image */}
//         <div className="hero-image-box relative w-[300px] h-[300px] md:w-[400px] md:h-[380px] lg:w-[600px] lg:h-[600px] flex items-center justify-center">
//           <div className="absolute w-[80%] h-[80%] bg-[#9DFF3A] opacity-20 blur-[80px] md:blur-[100px] lg:blur-[150px] rounded-full" />
          
//           <div className="relative w-full h-full">
//              <Image 
//                 src="/hero.jpeg" 
//                 alt="Hero Visual" 
//                 fill
//                 style={{ objectFit: 'contain' }}
//                 className="relative z-10 brightness-110 contrast-105" 
//                 priority
//               />
//           </div>
//         </div>

//       </div>

//       <style jsx>{`
//         /* --- IPAD (Portrait & Landscape) TARGETED CODE --- */
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .hero-section {
//             min-height: fit-content !important; /* சுழற்றும்போது அதிக காலியிடம் வருவதைத் தடுக்கும் */
//             align-items: flex-start !important; /* கண்டென்ட் தானாக மையத்திற்குப் போவதைத் தடுக்கும் */
//           }
//           .hero-container {
//             padding-top: 80px !important; /* Navbar-க்கும் Hero-வுக்கும் 80px இடைவெளி */
//             padding-bottom: 60px !important;
//             flex-direction: row !important; /* இமேஜ் மற்றும் டெக்ஸ்ட் அருகருகே இருக்கும் */
//             justify-content: space-between !important;
//             align-items: flex-start !important;
//             width: 95% !important;
//           }
//           .hero-h1 {
//             font-size: 42px !important;
//             width: 400px !important;
//             text-align: left !important;
//           }
//           .hero-p {
//             width: 400px !important;
//             text-align: left !important;
//           }
//           .hero-image-box {
//             width: 320px !important; /* iPad அகலத்திற்கு ஏற்ப இமேஜ் அளவு */
//             height: 320px !important;
//             flex-shrink: 0 !important;
//             margin-top: 20px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { hero } = siteData;

//   return (
//     <section className="hero-section w-full bg-black flex justify-center overflow-hidden min-h-[800px] md:min-h-fit lg:min-h-[800px] lg:mt-[80px] lg:mb-[88px]">
      
//       <div className="hero-container w-[90%] md:w-[95%] lg:w-[1600px] flex flex-col md:flex-row items-center justify-center md:justify-between pt-[140px] lg:pt-[100px] pb-[60px] md:pb-[40px] md:px-[40px] gap-[32px] md:gap-5 lg:gap-20">
        
//         {/* Left Side: Content */}
//         <div className="flex flex-col items-center md:items-start gap-[32px] md:gap-[40px] z-20 w-full md:w-auto">
          
//           <div className="flex flex-col items-center md:items-start gap-[16px] md:gap-[24px] w-full">
            
//             {/* Badge */}
//             <div 
//               style={{ 
//                 display: 'flex', padding: '10px 12px', justifyContent: 'center', alignItems: 'center', gap: '8px',
//                 borderRadius: '24px', border: '1px solid #4D4D4D', backdropFilter: 'blur(20px)', backgroundColor: 'rgba(255,255,255,0.05)'
//               }}
//             >
//               <div style={{ width: '9px', height: '9px', backgroundColor: '#9DFF3A', borderRadius: '50%', aspectRatio: '1/1' }} className="flex-shrink-0 shadow-[0_0_10px_#9DFF3A]" />
//               <span className="text-[#9DFF3A] font-alexandria text-[14px] font-[400] uppercase tracking-wider">
//                 {hero.badge}
//               </span>
//             </div>

//             <h1 
//               style={{ whiteSpace: 'pre-line' }}
//               className="hero-h1 w-full md:w-[480px] lg:w-[661px] text-[#E5E5E5] font-alexandria text-[40px] md:text-[48px] lg:text-[64px] font-[500] lg:font-[700] leading-[120%] text-center md:text-left capitalize m-0 "
//             >
//               {hero.title}
//             </h1>

//             {/* Description */}
//             <p className="hero-p w-full max-w-[385px] md:max-w-[420px] lg:max-w-none lg:w-[583px] text-[#999] font-alexandria text-[16px] md:font-inter md:text-[18px] lg:text-[20px] font-[400] leading-[1.5] md:leading-[140%] text-center md:text-left m-0 tracking-tight">
//               {hero.description}
//             </p>
//           </div>

//           {/* Buttons */}
//           <div className="flex flex-col md:flex-row items-center gap-[20px] md:gap-[24px]">
//             <button 
//               style={{
//                 display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
//                 borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000', border: 'none', outline: 'none', 
//                 cursor: 'pointer', fontSize: '18px'
//               }}
//               className="font-alexandria whitespace-nowrap w-fit" 
//             >
//               {hero.buttons.primary.label}
//             </button>

//             <button 
//               style={{
//                 display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
//                 borderRadius: '40px', border: '1.5px solid #4D4D4D', backgroundColor: 'transparent', 
//                 color: '#E5E5E5', cursor: 'pointer', fontSize: '18px'
//               }}
//               className="font-alexandria whitespace-nowrap w-fit"
//             >
//               <Image src={hero.buttons.secondary.icon} alt="Play" width={24} height={24} />
//               {hero.buttons.secondary.label}
//             </button>
//           </div>
//         </div>

//         {/* Right Side: Hero Image */}
//         <div className="hero-image-box relative w-[300px] h-[300px] md:w-[400px] md:h-[380px] lg:w-[600px] lg:h-[600px] flex items-center justify-center">
//           <div className="absolute w-[80%] h-[80%] bg-[#9DFF3A] opacity-20 blur-[80px] md:blur-[100px] lg:blur-[150px] rounded-full" />
          
//           <div className="relative w-full h-full">
//              <Image 
//                 src={hero.image} 
//                 alt="Hero Visual" 
//                 fill
//                 style={{ objectFit: 'contain' }}
//                 className="relative z-10 brightness-110 contrast-105" 
//                 priority
//               />
//           </div>
//         </div>

//       </div>

//       <style jsx>{`
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .hero-section {
//             min-height: fit-content !important;
//             align-items: flex-start !important;
//           }
//           .hero-container {
//             padding-top: 80px !important;
//             padding-bottom: 60px !important;
//             flex-direction: row !important;
//             justify-content: space-between !important;
//             align-items: flex-start !important;
//             width: 95% !important;
//           }
//           .hero-h1 {
//             font-size: 42px !important;
//             width: 400px !important;
//             text-align: left !important;
//           }
//           .hero-p {
//             width: 400px !important;
//             text-align: left !important;
//           }
//           .hero-image-box {
//             width: 320px !important;
//             height: 320px !important;
//             flex-shrink: 0 !important;
//             margin-top: 20px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Hero;


"use client";

import Image from 'next/image';
import siteData from '../data/siteData.json';

const Hero = () => {
  const { hero } = siteData;

  return (
    <section className="hero-section w-full bg-black flex justify-center overflow-hidden min-h-[800px] md:min-h-fit lg:min-h-[800px] lg:mt-[80px] lg:mb-[88px]">
      
      <div className="hero-container w-[90%] md:w-[95%] lg:w-[1600px] flex flex-col md:flex-row items-center justify-center md:justify-between pt-[140px] lg:pt-[100px] pb-[60px] md:pb-[40px] md:px-[40px] gap-[32px] md:gap-5 lg:gap-20">
        
        {/* Left Side: Content */}
        <div className="hero-content-wrapper flex flex-col items-center md:items-start gap-[32px] md:gap-[40px] z-20 w-full md:w-auto">
          
          <div className="hero-text-stack flex flex-col items-center md:items-start gap-[16px] md:gap-[24px] w-full">
            
            {/* Badge - Decentralised */}
            <div 
              style={{ 
                display: 'flex', padding: '10px 12px', justifyContent: 'center', alignItems: 'center', gap: '8px',
                borderRadius: '24px', border: '1px solid #4D4D4D', backdropFilter: 'blur(20px)', backgroundColor: 'rgba(255,255,255,0.05)'
              }}
              className="hero-badge-div"
            >
              <div style={{ width: '9px', height: '9px', backgroundColor: '#9DFF3A', borderRadius: '50%', aspectRatio: '1/1' }} className="flex-shrink-0 shadow-[0_0_10px_#9DFF3A]" />
              <span className="text-[#9DFF3A] font-alexandria text-[14px] font-[400] uppercase tracking-wider">
                {hero.badge}
              </span>
            </div>

            <h1 
              style={{ whiteSpace: 'pre-line' }}
              className="hero-h1 w-full md:w-[480px] lg:w-[661px] text-[#E5E5E5] font-alexandria text-[40px] md:text-[48px] lg:text-[64px] font-[500] lg:font-[700] leading-[120%] text-center md:text-left capitalize m-0 "
            >
              {hero.title}
            </h1>

            {/* Description */}
            <p className="hero-p w-full max-w-[385px] md:max-w-[420px] lg:max-w-none lg:w-[583px] text-[#999] font-alexandria text-[16px] md:font-inter md:text-[18px] lg:text-[20px] font-[400] leading-[1.5] md:leading-[140%] text-center md:text-left m-0 tracking-tight">
              {hero.description}
            </p>
          </div>

          {/* Buttons */}
          <div className="hero-button-group flex flex-col md:flex-row items-center gap-[20px] md:gap-[24px]">
            <button 
              style={{
                display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
                borderRadius: '40px', backgroundColor: '#9DFF3A', color: '#000', border: 'none', outline: 'none', 
                cursor: 'pointer', fontSize: '18px'
              }}
              className="hero-primary-btn font-alexandria whitespace-nowrap w-fit" 
            >
              {hero.buttons.primary.label}
            </button>

            <button 
              style={{
                display: 'flex', padding: '14px 24px', justifyContent: 'center', alignItems: 'center', gap: '6px', 
                borderRadius: '40px', border: '1.5px solid #4D4D4D', backgroundColor: 'transparent', 
                color: '#E5E5E5', cursor: 'pointer', fontSize: '18px'
              }}
              className="hero-secondary-btn font-alexandria whitespace-nowrap w-fit"
            >
              <Image src={hero.buttons.secondary.icon} alt="Play" width={24} height={24} className="hero-btn-icon" />
              {hero.buttons.secondary.label}
            </button>
          </div>
        </div>

        {/* Right Side: Hero Image */}
        <div className="hero-image-box relative w-[300px] h-[300px] md:w-[400px] md:h-[380px] lg:w-[600px] lg:h-[600px] flex items-center justify-center">
          <div className="absolute w-[80%] h-[80%] bg-[#9DFF3A] opacity-20 blur-[80px] md:blur-[100px] lg:blur-[150px] rounded-full" />
          
          <div className="relative w-full h-full">
             <Image 
                src={hero.image} 
                alt="Hero Visual" 
                fill
                style={{ objectFit: 'contain' }}
                className="relative z-10 brightness-110 contrast-105" 
                priority
              />
          </div>
        </div>

      </div>

      <style jsx>{`
        /* iPad styles - No changes */
        @media (min-width: 768px) and (max-width: 1024px) {
          .hero-section { min-height: fit-content !important; align-items: flex-start !important; }
          .hero-container { padding-top: 80px !important; padding-bottom: 60px !important; flex-direction: row !important; justify-content: space-between !important; align-items: flex-start !important; width: 95% !important; }
          .hero-h1 { font-size: 42px !important; width: 400px !important; text-align: left !important; }
          .hero-p { width: 400px !important; text-align: left !important; }
          .hero-image-box { width: 320px !important; height: 320px !important; flex-shrink: 0 !important; margin-top: 20px; }
        }

        /* iPhone Rotate (Landscape) Optimization */
        @media (max-width: 932px) and (orientation: landscape) {
          .hero-section {
            min-height: fit-content !important;
            padding-top: 10px !important;
            height: auto !important;
          }
          .hero-container {
            flex-direction: row !important;
            justify-content: space-between !important;
            align-items: flex-start !important; 
            padding-top: 20px !important;
            padding-bottom: 20px !important;
            gap: 20px !important;
          }
          /* Alignment: Badge மற்றும் Text-ஐ இடது பக்கம் தள்ள */
          .hero-content-wrapper, .hero-text-stack {
            align-items: flex-start !important;
            width: 60% !important;
          }
          .hero-badge-div {
            align-self: flex-start !important;
          }
          .hero-h1 {
            font-size: 26px !important;
            text-align: left !important;
            width: 100% !important;
          }
         .hero-p {
            font-size: 14px !important;
            text-align: left !important;
            width: 100% !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 3 !important; /* 2 வரிகள் மட்டும் */
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
          
          /* Buttons: அளவைக் குறைத்தல் */
          .hero-button-group {
            flex-direction: row !important;
            justify-content: flex-start !important;
            gap: 12px !important;
          }
          .hero-primary-btn, .hero-secondary-btn {
            padding: 8px 16px !important; /* Reduced padding */
            font-size: 14px !important;    /* Reduced font size */
          }
          
          /* Image: உயரம் குறையாமல் இருக்க 180px ஆகக் குறைப்பு */
          .hero-image-box {
            width: 250px !important; 
            height: 250px !important;
            flex-shrink: 0 !important;
            align-self: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;