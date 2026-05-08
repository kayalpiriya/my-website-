// "use client";

// import React from 'react';

// const MoreFeatures = () => {
//   const featureData = [
//     {
//       icon: "/hugeicons_flow-connection.svg",
//       title: "Connectivity and ubiquity",
//       desc: "Connectivity and Ubiquity. The focal points of Web 3.0 emphasize connectivity and ubiquity, ensuring seamless interactions between users and devices within"
//     },
//     {
//       icon: "/material-symbols_security.svg",
//       title: "Secure Transaction",
//       desc: "Ensuring every transaction is protected with cutting-edge security, giving you the confidence to exchange, invest, and grow in a safe and trusted environment."
//     },
//     {
//       icon: "/hugeicons_blockchain-02.svg",
//       title: "Blockchain and decentralization",
//       desc: "Most important of all, the assurance of blockchain and decentralization helps in encouraging communication between software and browser plugins."
//     }
//   ];

//   return (
//     <section className="more-features-section">
//       {/* 1. Header Area */}
//       <div className="header-container">
//         {/* Badge */}
//         <div className="feature-badge">
//           <span>Feature</span>
//         </div>

//         {/* Title */}
//         <h2 className="main-title">
//           The Future Of Blockchain Technology
//         </h2>

//         {/* Subtitle */}
//         <p className="main-subtitle">
//           Leading the way in blockchain innovation, we are redefining how the world connects, secures, and transacts, bringing a new era of decentralized technology.
//         </p>
//       </div>

//       {/* 2. Main Content Area */}
//       <div className="content-layout">
        
//         {/* Left: Image Section */}
//         <div className="gloss-image" />

//         {/* Right: Boxes Section */}
//         <div className="boxes-container">
//           {featureData.map((item, index) => (
//             <div key={index} className="feature-card">
//               {/* Icon - Left Side */}
//               <img src={item.icon} alt="icon" className="card-icon" />
              
//               {/* Text Block - Right Side */}
//               <div className="card-text">
//                 <h4 className="card-title">{item.title}</h4>
//                 <p className="card-desc">{item.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (Unchanged) --- */
//         .more-features-section {
//           width: 100%;
//           background: #000;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 60px 120px;
//           overflow: hidden;
//         }

//         .header-container {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           width: 100%;
//         }

//         .feature-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px;
//         }
//         .feature-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .main-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           letter-spacing: -1.2px; 
//           line-height: 100%;
//           margin-bottom: 20px;
//           text-transform: capitalize;
//           white-space: nowrap;
//         }

//         .main-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           line-height: 140%;
//           max-width: 644px;
//           margin-bottom: 80px;
//         }

//         .content-layout {
//           display: flex;
//           flex-direction: row;
//           align-items: flex-start;
//           justify-content: center;
//           gap: 72px;
//           max-width: 1200px;
//           width: 100%;
//         }

//         .gloss-image {
//           width: 506px;
//           height: 506px;
//           background-image: url("/image.png");
//           background-size: cover;
//           background-position: center;
//           mix-blend-mode: screen;
//           flex-shrink: 0;
//           border-radius: 24px;
//         }

//         .boxes-container {
//           display: flex;
//           flex-direction: column;
//           gap: 40px;
//           flex: 1;
//         }

//         .feature-card {
//           display: flex;
//           padding: 30px 20px;
//           border-radius: 20px;
//           border: 1px solid #4D4D4D;
//           background: #0F0F0F;
//           gap: 16px;
//           align-items: flex-start;
//         }

//         .card-icon { width: 30px; height: 30px; margin-top: 2px; }
//         .card-text { display: flex; flex-direction: column; gap: 8px; text-align: left; }
//         .card-title { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; font-weight: 400; margin: 0; }
//         .card-desc { color: #999; font-family: 'Alexandria'; font-size: 16px; font-weight: 400; margin: 0; }

//         /* --- IPAD (Portrait & Rotate) & IPHONE STYLES --- */
//         /* Increased to 1100px to capture iPad Rotate (Landscape) */
//         @media (max-width: 1100px) {
//           .more-features-section {
//             padding: 40px 24px !important; 
//           }

//           .main-title {
//             font-size: 28px !important;
//             white-space: normal !important;
//             text-align: center !important;
//             width: 100%;
//             max-width: 500px;
//           }

//           .main-subtitle {
//             font-size: 16px !important;
//             margin-bottom: 40px !important;
//             max-width: 100%;
//           }

//           .content-layout {
//             flex-direction: column !important; /* Forces vertical stack on iPad rotate */
//             align-items: center !important;
//             gap: 40px !important;
//           }

//           .gloss-image {
//             width: 350px !important; /* Slightly bigger for iPad than iPhone */
//             height: 350px !important;
//             mix-blend-mode: normal !important; 
//             background-size: contain !important;
//             border-radius: 0px !important;
//           }

//           .boxes-container {
//             width: 100%;
//             gap: 24px !important;
//           }

//           .feature-card {
//             padding: 24px 20px !important;
//             gap: 16px !important;
//           }

//           .card-desc {
//             font-size: 14px !important;
//           }
//         }

//         /* Specific extra fix for iPhone screens */
//         @media (max-width: 480px) {
//           .gloss-image {
//             width: 300px !important;
//             height: 300px !important;
//           }
//           .main-title {
//             font-size: 26px !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default MoreFeatures;



"use client";

import React from 'react';
import siteData from '../data/siteData.json';

const MoreFeatures = () => {
  const { moreFeatures } = siteData;

  return (
    <section className="more-features-section">
      {/* 1. Header Area */}
      <div className="header-container">
        {/* Badge */}
        <div className="feature-badge">
          <span>{moreFeatures.badge}</span>
        </div>

        {/* Title */}
        <h2 className="main-title">
          {moreFeatures.title}
        </h2>

        {/* Subtitle */}
        <p className="main-subtitle">
          {moreFeatures.subtitle}
        </p>
      </div>

      {/* 2. Main Content Area */}
      <div className="content-layout">
        
        {/* Left: Image Section */}
        <div className="gloss-image" />

        {/* Right: Boxes Section */}
        <div className="boxes-container">
          {moreFeatures.list.map((item, index) => (
            <div key={index} className="feature-card">
              {/* Icon - Left Side */}
              <img src={item.icon} alt={item.title} className="card-icon" />
              
              {/* Text Block - Right Side */}
              <div className="card-text">
                <h4 className="card-title">{item.title}</h4>
                <p className="card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* உங்கள் ஒரிஜினல் ஸ்டைல்கள் - இதில் எந்த மாற்றமும் செய்யப்படவில்லை */}
      <style jsx>{`
        /* --- DESKTOP STYLES (Unchanged) --- */
        .more-features-section {
          width: 100%;
          background: #000;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 60px 120px;
          overflow: hidden;
        }

        .header-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
        }

        .feature-badge {
          display: inline-flex;
          padding: 12px 20px;
          justify-content: center;
          align-items: center;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          backdrop-filter: blur(20px);
          margin-bottom: 20px;
        }
        .feature-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

        .main-title {
          color: #E5E5E5;
          font-family: 'Alexandria';
          font-size: 48px;
          letter-spacing: -1.2px; 
          line-height: 100%;
          margin-bottom: 20px;
          text-transform: capitalize;
          white-space: nowrap;
        }

        .main-subtitle {
          color: #999;
          font-family: 'Inter';
          font-size: 18px;
          line-height: 140%;
          max-width: 644px;
          margin-bottom: 80px;
        }

        .content-layout {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: center;
          gap: 72px;
          max-width: 1200px;
          width: 100%;
        }

        .gloss-image {
          width: 506px;
          height: 506px;
          background-image: url("/image.png");
          background-size: cover;
          background-position: center;
          mix-blend-mode: screen;
          flex-shrink: 0;
          border-radius: 24px;
        }

        .boxes-container {
          display: flex;
          flex-direction: column;
          gap: 40px;
          flex: 1;
        }

        .feature-card {
          display: flex;
          padding: 30px 20px;
          border-radius: 20px;
          border: 1px solid #4D4D4D;
          background: #0F0F0F;
          gap: 16px;
          align-items: flex-start;
        }

        .card-icon { width: 30px; height: 30px; margin-top: 2px; }
        .card-text { display: flex; flex-direction: column; gap: 8px; text-align: left; }
        .card-title { color: #E5E5E5; font-family: 'Inter'; font-size: 20px; font-weight: 400; margin: 0; }
        .card-desc { color: #999; font-family: 'Alexandria'; font-size: 16px; font-weight: 400; margin: 0; }

        /* --- IPAD & IPHONE STYLES --- */
        @media (max-width: 1100px) {
          .more-features-section {
            padding: 40px 24px !important; 
          }

          .main-title {
            font-size: 28px !important;
            white-space: normal !important;
            text-align: center !important;
            width: 100%;
            max-width: 500px;
          }

          .main-subtitle {
            font-size: 16px !important;
            margin-bottom: 40px !important;
            max-width: 100%;
          }

          .content-layout {
            flex-direction: column !important;
            align-items: center !important;
            gap: 40px !important;
          }

          .gloss-image {
            width: 350px !important;
            height: 350px !important;
            mix-blend-mode: normal !important; 
            background-size: contain !important;
            border-radius: 0px !important;
          }

          .boxes-container {
            width: 100%;
            gap: 24px !important;
          }

          .feature-card {
            padding: 24px 20px !important;
            gap: 16px !important;
          }

          .card-desc {
            font-size: 14px !important;
          }
        }

        @media (max-width: 480px) {
          .gloss-image {
            width: 300px !important;
            height: 300px !important;
          }
          .main-title {
            font-size: 26px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default MoreFeatures;