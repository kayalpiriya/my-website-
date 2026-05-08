// "use client";

// import Image from 'next/image';

// const Brands = () => {
//   return (
//     <section 
//       style={{
//         display: 'flex',
//         padding: '40px 0',
//         flexDirection: 'column',
//         alignItems: 'center',
//         gap: '40px',
//         alignSelf: 'stretch',
//         background: '#0F0F0F' 
//       }}
//       className="w-full mt-[40px] md:mt-[120px] lg:mt-[88px]" 
//     >
//       {/* 1. Title: Satisfied partners */}
//       <p 
//         style={{
//           color: '#999', 
//           textAlign: 'center',
//           fontFamily: 'Alexandria',
//           fontSize: '16px',
//           fontStyle: 'normal',
//           fontWeight: '400',
//           lineHeight: 'normal'
//         }}
//         className="m-0"
//       >
//         Satisfied partners
//       </p>

//       {/* 2. Logos Container */}
//       {/* added "logos-wrapper" class for landscape fix */}
//       <div className="logos-wrapper w-full max-w-[340px] md:max-w-[1440px] mx-auto flex flex-wrap justify-center items-center gap-x-[20px] md:gap-x-[72px] gap-y-[20px] md:gap-y-[32px]">
        
//         {/* Logo 1 */}
//         <div className="relative w-[97px] h-[23.248px] md:w-[129px] md:h-[32px]">
//           <Image 
//             src="/Frame.svg" 
//             alt="Partner 1" 
//             fill 
//             className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//           />
//         </div>

//         {/* Logo 2 */}
//         <div className="relative w-[96px] h-[23.631px] md:w-[130px] md:h-[32px]">
//           <Image 
//             src="/Frame (1).svg" 
//             alt="Partner 2" 
//             fill 
//             className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//           />
//         </div>

//         {/* Logo 3 */}
//         <div className="relative w-[97px] h-[23.515px] md:w-[131px] md:h-[32px]">
//           <Image 
//             src="/Frame (2).svg" 
//             alt="Partner 3" 
//             fill 
//             className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//           />
//         </div>

//         {/* Logo 4 */}
//         <div className="relative w-[88px] h-[21.496px] md:w-[132px] md:h-[32px]">
//           <Image 
//             src="/Frame (3).svg" 
//             alt="Partner 4" 
//             fill 
//             className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//           />
//         </div>

//         {/* Logo 5 */}
//         <div className="relative w-[88px] h-[21.333px] md:w-[131px] md:h-[32px]">
//           <Image 
//             src="/Frame (5).svg" 
//             alt="Partner 5" 
//             fill 
//             className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//           />
//         </div>

//       </div>

//       <style jsx>{`
//         /* iPhone Rotate (Landscape) Fix */
//         @media only screen and (max-width: 932px) and (orientation: landscape) {
//           .logos-wrapper {
//             max-width: 100% !important; /* Removes the 340px limit */
//             flex-wrap: nowrap !important; /* Forces all logos in one line */
//             justify-content: center !important;
//             padding: 0 20px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Brands;



// "use client";

// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Brands = () => {
//   const { brands } = siteData;

//   return (
//     <section 
//       style={{
//         display: 'flex', padding: '40px 0', flexDirection: 'column',
//         alignItems: 'center', gap: '40px', alignSelf: 'stretch', background: '#0F0F0F' 
//       }}
//       className="w-full mt-[40px] md:mt-[120px] lg:mt-[88px]" 
//     >
//       {/* Title */}
//       <p 
//         style={{
//           color: '#999', textAlign: 'center', fontFamily: 'Alexandria',
//           fontSize: '16px', fontStyle: 'normal', fontWeight: '400', lineHeight: 'normal'
//         }}
//         className="m-0"
//       >
//         {brands.title}
//       </p>

//       {/* Logos Container */}
//       <div className="logos-wrapper w-full max-w-[340px] md:max-w-[1440px] mx-auto flex flex-wrap justify-center items-center gap-x-[20px] md:gap-x-[72px] gap-y-[20px] md:gap-y-[32px]">
        
//         {brands.logos.map((logo) => (
//           <div 
//             key={logo.id}
//             className={`relative brand-logo-${logo.id}`}
//             style={{ width: logo.mW, height: logo.mH }}
//           >
//             <Image 
//               src={logo.src} 
//               alt={logo.alt} 
//               fill 
//               className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
//             />
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         @media (min-width: 768px) {
//           .brand-logo-1 { width: 129px !important; height: 32px !important; }
//           .brand-logo-2 { width: 130px !important; height: 32px !important; }
//           .brand-logo-3 { width: 131px !important; height: 32px !important; }
//           .brand-logo-4 { width: 132px !important; height: 32px !important; }
//           .brand-logo-5 { width: 131px !important; height: 32px !important; }
//         }

//         @media only screen and (max-width: 932px) and (orientation: landscape) {
//           .logos-wrapper {
//             max-width: 100% !important;
//             flex-wrap: nowrap !important;
//             justify-content: center !important;
//             padding: 0 20px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Brands;



"use client";

import Image from 'next/image';
import siteData from '../data/siteData.json';

const Brands = () => {
  const { brands } = siteData;

  return (
    <section 
      style={{
        display: 'flex', padding: '40px 0', flexDirection: 'column',
        alignItems: 'center', gap: '40px', alignSelf: 'stretch', background: '#0F0F0F' 
      }}
      className="w-full mt-[40px] md:mt-[120px] lg:mt-[88px]" 
    >
      {/* Title */}
      <p 
        style={{
          color: '#999', textAlign: 'center', fontFamily: 'Alexandria',
          fontSize: '16px', fontStyle: 'normal', fontWeight: '400', lineHeight: 'normal'
        }}
        className="m-0"
      >
        {brands.title}
      </p>

      {/* Logos Container */}
      <div className="logos-wrapper w-full max-w-[340px] md:max-w-[1440px] mx-auto flex flex-wrap justify-center items-center gap-x-[20px] md:gap-x-[72px] gap-y-[20px] md:gap-y-[32px]">
        
        {brands.logos.map((logo) => (
          <div 
            key={logo.id}
            className={`relative brand-logo-${logo.id} flex-shrink-0`}
            style={{ width: logo.mW, height: logo.mH }}
          >
            <Image 
              src={logo.src} 
              alt={logo.alt} 
              fill 
              className="object-contain grayscale opacity-80 hover:opacity-100 transition-opacity" 
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        /* --- DESKTOP SIZES --- */
        @media (min-width: 768px) {
          .brand-logo-1 { width: 129px !important; height: 32px !important; }
          .brand-logo-2 { width: 130px !important; height: 32px !important; }
          .brand-logo-3 { width: 131px !important; height: 32px !important; }
          .brand-logo-4 { width: 132px !important; height: 32px !important; }
          .brand-logo-5 { width: 131px !important; height: 32px !important; }
        }

        /* --- IPAD SPECIFIC (768px to 1100px) --- */
        @media (min-width: 768px) and (max-width: 1100px) {
          .logos-wrapper {
            flex-wrap: nowrap !important; 
            gap: 20px !important; 
            justify-content: center !important;
            max-width: 100% !important;
            padding: 0 20px;
          }
        }

        /* --- IPHONE ROTATE FIX --- */
        @media only screen and (max-width: 932px) and (orientation: landscape) {
          .logos-wrapper {
            max-width: 100% !important;
            flex-wrap: nowrap !important;
            justify-content: center !important;
            padding: 0 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Brands;