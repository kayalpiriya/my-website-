// "use client";

// import Image from 'next/image';

// const Features = () => {
//   const featureData = [
//     {
//       icon: "/hugeicons_blockchain-04.svg",
//       title: "Scalability",
//       desc: "Adapt and grow, no matter the demand on grow"
//     },
//     {
//       icon: "/Scale.svg",
//       title: "Decentralisation",
//       desc: "Decentralization. Web3 aims to move away from the centralized"
//     },
//     {
//       icon: "/Icons.svg",
//       title: "Connectivity",
//       desc: "computers will be able to understand information similarly to humans"
//     }
//   ];

//   return (
//     <section className="features-container">
//       {/* 1. Header Area */}
//       <div className="header-area">
//         {/* Badge */}
//         <div className="badge-wrapper">
//           <div className="features-badge">
//             <span>Features</span>
//           </div>
//         </div>

//         {/* Title */}
//         <h2 className="features-title"> Future Breakdown </h2>

//         {/* Subtitle */}
//         <p className="features-subtitle">
//           Secure, scalable, and decentralized solutions for your digital assets—experience the future of financial freedom.
//         </p>
//       </div>

//       {/* 2. Boxes Area */}
//       <div className="boxes-wrapper">
//         {featureData.map((item, index) => (
//           <div key={index} className="feature-box">
//             <div className="icon-container">
//               <Image src={item.icon} alt={item.title} fill className="object-contain" />
//             </div>
//             <div className="text-container">
//               <h3>{item.title}</h3>
//               <p>{item.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (Exactly as you provided) --- */
//         .features-container {
//           background: #000;
//           width: 100%;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 80px px;
//           margin-top: 80px; 
//         }

//         .header-area {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           width: 100%;
//         }

//         .badge-wrapper { margin-bottom: 20px; } 
        
//         .features-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(255, 255, 255, 0.04);
//           backdrop-filter: blur(20px);
//         }
//         .features-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .features-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           margin: 0 0 20px 0; 
//         }

//         .features-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           max-width: 644px;
//           line-height: 140%;
//           margin: 0 0 80px 0; 
//         }

//         .boxes-wrapper {
//           display: flex;
//           flex-direction: row;
//           gap: 24px;
//           width: 100%;
//           max-width: 1400px;
//           justify-content: center;
//         }

//         .feature-box {
//           flex: 1;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 40px 24px;
//           gap: 36px;
//           border-radius: 12px;
//           border: 1px solid #4D4D4D;
//           background: rgba(255, 255, 255, 0.04);
//         }

//         .icon-container { position: relative; width: 48px; height: 48px; flex-shrink: 0; }
        
//         .text-container { display: flex; flex-direction: column; gap: 16px; width: 100%; text-align: center; }
//         .text-container h3 { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; margin: 0; }
//         .text-container p { color: #999; font-family: 'Alexandria'; font-size: 16px; margin: 0; }

//         /* --- IPAD STYLES (2 boxes top, 1 box bottom - 2,1 Layout) --- */
//         @media (min-width: 700px) and (max-width: 1100px) {
//           .boxes-wrapper {
//             flex-wrap: wrap; /* Allows wrapping to second line */
//             justify-content: center;
//             gap: 20px;
//             padding: 0 20px;
//           }
//           .feature-box {
//             flex: none; /* Stops the desktop 'flex: 1' stretching */
//             width: 45%; /* This ensures 2 boxes fit per row */
//             min-width: 320px;
//           }
//         }

//         /* --- IPHONE STYLES (Stacking + Rotation Full Width) --- */
//         @media (max-width: 699px) {
//           .features-container {
//             padding: 20px;
//             margin-top: 40px !important;
//           }
//           .features-title { font-size: 32px; }
//           .features-subtitle { 
//             font-size: 16px;
//             margin-bottom: 30px !important; 
//           }
//           .boxes-wrapper {
//             flex-direction: column;
//             align-items: center;
//             gap: 20px;
//           }
//           .feature-box {
//             width: 100%; /* iPhone rotate panna box full width aah varum */
//             max-width: 100% !important;
//             flex: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Features;



// "use client";

// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Features = () => {
//   const { features } = siteData;

//   return (
//     <section className="features-container">
//       {/* 1. Header Area */}
//       <div className="header-area">
//         {/* Badge */}
//         <div className="badge-wrapper">
//           <div className="features-badge">
//             <span>{features.badge}</span>
//           </div>
//         </div>

//         {/* Title */}
//         <h2 className="features-title">{features.title}</h2>

//         {/* Subtitle */}
//         <p className="features-subtitle">
//           {features.subtitle}
//         </p>
//       </div>

//       {/* 2. Boxes Area */}
//       <div className="boxes-wrapper">
//         {features.list.map((item, index) => (
//           <div key={index} className="feature-box">
//             <div className="icon-container">
//               <Image src={item.icon} alt={item.title} fill className="object-contain" />
//             </div>
//             <div className="text-container">
//               <h3>{item.title}</h3>
//               <p>{item.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (Exactly as you provided) --- */
//         .features-container {
//           background: #000;
//           width: 100%;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 80px px; 
//           margin-top: 80px; 
//         }

//         .header-area {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           width: 100%;
//         }

//         .badge-wrapper { margin-bottom: 20px; } 
        
//         .features-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(255, 255, 255, 0.04);
//           backdrop-filter: blur(20px);
//         }
//         .features-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .features-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           margin: 0 0 20px 0; 
//         }

//         .features-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           max-width: 644px;
//           line-height: 140%;
//           margin: 0 0 80px 0; 
//         }

//         .boxes-wrapper {
//           display: flex;
//           flex-direction: row;
//           gap: 24px;
//           width: 100%;
//           max-width: 1400px;
//           justify-content: center;
//         }

//         .feature-box {
//           flex: 1;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 40px 24px;
//           gap: 36px;
//           border-radius: 12px;
//           border: 1px solid #4D4D4D;
//           background: rgba(255, 255, 255, 0.04);
//         }

//         .icon-container { position: relative; width: 48px; height: 48px; flex-shrink: 0; }
        
//         .text-container { display: flex; flex-direction: column; gap: 16px; width: 100%; text-align: center; }
//         .text-container h3 { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; margin: 0; }
//         .text-container p { color: #999; font-family: 'Alexandria'; font-size: 16px; margin: 0; }

//         /* --- IPAD STYLES --- */
//         @media (min-width: 700px) and (max-width: 1100px) {
//           .boxes-wrapper {
//             flex-wrap: wrap; 
//             justify-content: center;
//             gap: 20px;
//             padding: 0 20px;
//           }
//           .feature-box {
//             flex: none; 
//             width: 45%; 
//             min-width: 320px;
//           }
//         }

//         /* --- IPHONE STYLES --- */
//         @media (max-width: 699px) {
//           .features-container {
//             padding: 20px;
//             margin-top: 40px !important;
//           }
//           .features-title { font-size: 32px; }
//           .features-subtitle { 
//             font-size: 16px;
//             margin-bottom: 30px !important; 
//           }
//           .boxes-wrapper {
//             flex-direction: column;
//             align-items: center;
//             gap: 20px;
//           }
//           .feature-box {
//             width: 100%; 
//             max-width: 100% !important;
//             flex: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Features;



// "use client";

// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Features = () => {
//   const { features } = siteData;

//   return (
//     <section className="features-container">
//       {/* 1. Header Area */}
//       <div className="header-area">
//         {/* Badge */}
//         <div className="badge-wrapper">
//           <div className="features-badge">
//             <span>{features.badge}</span>
//           </div>
//         </div>

//         {/* Title */}
//         <h2 className="features-title">{features.title}</h2>

//         {/* Subtitle */}
//         <p className="features-subtitle">
//           {features.subtitle}
//         </p>
//       </div>

//       {/* 2. Boxes Area */}
//       <div className="boxes-wrapper">
//         {features.list.map((item, index) => (
//           <div key={index} className="feature-box">
//             <div className="icon-container">
//               <Image src={item.icon} alt={item.title} fill className="object-contain" />
//             </div>
//             <div className="text-container">
//               <h3>{item.title}</h3>
//               <p>{item.desc}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* உங்கள் ஒரிஜினல் ஸ்டைல்கள் அப்படியே - iPad பகுதியில் மட்டும் திருத்தம் */}
//       <style jsx>{`
//         /* --- DESKTOP STYLES (Exactly as you provided) --- */
//         .features-container {
//           background: #000;
//           width: 100%;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 80px px; /* உங்கள் ஒரிஜினல் வரி */
//           margin-top: 80px; 
//         }

//         .header-area {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           width: 100%;
//         }

//         .badge-wrapper { margin-bottom: 20px; } 
        
//         .features-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(255, 255, 255, 0.04);
//           backdrop-filter: blur(20px);
//         }
//         .features-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .features-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           margin: 0 0 20px 0; 
//         }

//         .features-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           max-width: 644px;
//           line-height: 140%;
//           margin: 0 0 80px 0; 
//         }

//         .boxes-wrapper {
//           display: flex;
//           flex-direction: row;
//           gap: 24px;
//           width: 100%;
//           max-width: 1400px;
//           justify-content: center;
//         }

//         .feature-box {
//           flex: 1;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 40px 24px;
//           gap: 36px;
//           border-radius: 12px;
//           border: 1px solid #4D4D4D;
//           background: rgba(255, 255, 255, 0.04);
//         }

//         .icon-container { position: relative; width: 48px; height: 48px; flex-shrink: 0; }
        
//         .text-container { display: flex; flex-direction: column; gap: 16px; width: 100%; text-align: center; }
//         .text-container h3 { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; margin: 0; }
//         .text-container p { color: #999; font-family: 'Alexandria'; font-size: 16px; margin: 0; }

//         /* --- IPAD STYLES (Fixed to Single Line without changing desktop) --- */
//         @media (min-width: 700px) and (max-width: 1100px) {
//           .boxes-wrapper {
//             flex-wrap: nowrap !important; /* ஒரே வரியில் இருக்க கட்டாயப்படுத்துகிறது */
//             gap: 20px;
//             padding: 0 20px;
//           }
//           .feature-box {
//             flex: 1 !important; 
//             width: auto !important;
//             min-width: 0 !important;
//           }
//         }

//         /* --- IPHONE STYLES (Exactly as you provided) --- */
//         @media (max-width: 699px) {
//           .features-container {
//             padding: 20px;
//             margin-top: 40px !important;
//           }
//           .features-title { font-size: 32px; }
//           .features-subtitle { 
//             font-size: 16px;
//             margin-bottom: 30px !important; 
//           }
//           .boxes-wrapper {
//             flex-direction: column;
//             align-items: center;
//             gap: 20px;
//           }
//           .feature-box {
//             width: 100%; 
//             max-width: 100% !important;
//             flex: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Features;


"use client";

import Image from 'next/image';
import siteData from '../data/siteData.json';

const Features = () => {
  const { features } = siteData;

  return (
    <section className="features-container">
      {/* 1. Header Area */}
      <div className="header-area">
        {/* Badge */}
        <div className="badge-wrapper">
          <div className="features-badge">
            <span>{features.badge}</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="features-title">{features.title}</h2>

        {/* Subtitle */}
        <p className="features-subtitle">
          {features.subtitle}
        </p>
      </div>

      {/* 2. Boxes Area */}
      <div className="boxes-wrapper">
        {features.list.map((item, index) => (
          <div key={index} className="feature-box">
            <div className="icon-container">
              <Image src={item.icon} alt={item.title} fill className="object-contain" />
            </div>
            <div className="text-container">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        /* --- DESKTOP STYLES (Exactly as you provided) --- */
        .features-container {
          background: #000;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 80px px; 
          margin-top: 80px; 
          
        }

        .header-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
        }

        .badge-wrapper { margin-bottom: 20px; } 
        
        .features-badge {
          display: inline-flex;
          padding: 12px 20px;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(20px);
        }
        .features-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

        .features-title {
          color: #E5E5E5;
          font-family: 'Alexandria';
          font-size: 48px;
          font-weight: 400;
          line-height: 100%;
          margin: 0 0 20px 0; 
        }

        .features-subtitle {
          color: #999;
          font-family: 'Inter';
          font-size: 18px;
          max-width: 644px;
          line-height: 140%;
          margin: 0 0 80px 0; 
        }

        .boxes-wrapper {
          display: flex;
          flex-direction: row;
          gap: 24px;
          width: 100%;
          max-width: 1400px;
          justify-content: center;
        }

        .feature-box {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 40px 24px;
          gap: 36px;
          border-radius: 12px;
          border: 1px solid #4D4D4D;
          background: rgba(255, 255, 255, 0.04);
        }

        .icon-container { position: relative; width: 48px; height: 48px; flex-shrink: 0; }
        
        .text-container { display: flex; flex-direction: column; gap: 16px; width: 100%; text-align: center; }
        .text-container h3 { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; margin: 0; }
        .text-container p { color: #999; font-family: 'Alexandria'; font-size: 16px; margin: 0; }

        /* --- IPAD STYLES (Padding specifically reduced for iPad) --- */
        @media (min-width: 700px) and (max-width: 1100px) {
          .features-container {
            padding: 10px 20px !important; 
            margin-top: 30px !important;
            
          }
          .features-subtitle {
            margin-bottom: 30px !important; /* Subtitle-க்கும் பாக்ஸிற்கும் இடைவெளி குறைக்கப்பட்டுள்ளது */
          }
          .boxes-wrapper {
            flex-wrap: nowrap !important;
            gap: 16px !important;
            padding: 0 20px;
          }
          .feature-box {
            flex: 1 !important; 
            width: auto !important;
            min-width: 0 !important;
            padding: 24px 16px !important;
            gap: 16px !important;
          }
        }

        /* --- IPHONE STYLES (Exactly as you provided) --- */
        @media (max-width: 699px) {
          .features-container {
            padding: 20px;
            margin-top: 40px !important;
          }
          .features-title { font-size: 32px; }
          .features-subtitle { 
            font-size: 16px;
            margin-bottom: 30px !important; 
          }
          .boxes-wrapper {
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }
          .feature-box {
            width: 100%; 
            max-width: 100% !important;
            flex: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Features;