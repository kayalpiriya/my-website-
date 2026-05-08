// "use client";

// import React from 'react';

// const CTA = () => {
//   return (
//     <section className="cta-section">
//       {/* Revolutionary Badge */}
//       <div className="revolutionary-badge">
//         <span className="badge-text">Revolutionary</span>
//       </div>

//       {/* Title - Optimized for 3 lines on Mobile */}
//       <h2 className="cta-title">
//         Enhance Your Design Workflow With Seamless Landing Pages
//       </h2>

//       {/* Subtitle */}
//       <p className="cta-subtitle">
//         Join a thriving community committed to safeguarding digital assets, empowering your financial journey with trust, innovation, and security
//       </p>

//       {/* Get Started Button */}
//       <button className="get-started-btn">
//         Get Started
//       </button>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (UNCHANGED) --- */
//         .cta-section {
//           display: flex;
//           padding: 80px 120px;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           align-self: stretch;
//           background: #0F0F0F;
//           width: 100%;
//         }

//         .revolutionary-badge {
//           display: flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; /* Gap to Title */
//         }

//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//           font-weight: 400;
//         }

//         .cta-title {
//           width: 878px;
//           color: #E5E5E5;
//           text-align: center;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//         }

//         .cta-subtitle {
//           width: 644px;
//           color: #999;
//           text-align: center;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//           line-height: 140%;
//           margin-bottom: 20px;
//         }

//         .get-started-btn {
//           display: flex;
//           padding: 14px 24px;
//           justify-content: center;
//           align-items: center;
//           background: #9DFF3A;
//           color: #000;
//           border: none;
//           cursor: pointer;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//         }

//         /* --- IPHONE RESPONSIVE CODE --- */
//         @media (max-width: 768px) {
//           .cta-section {
//             padding: 40px 20px; /* Top/Bottom gap 40 */
//           }

//           .revolutionary-badge {
//             margin-bottom: 20px; /* Badge to title gap 20 */
//           }

//           .cta-title {
//             font-size: 28px;
//             line-height: 110%;
//             letter-spacing: -1.2px; /* Squeezes characters slightly to fit in 3 lines */
//             margin-bottom: 20px; /* Title to subtitle gap 20 */
//             width: 100%;
//             max-width: 360px; /* Optimized width for iPhone screens */
//             text-align: center;
//             align-self: center;
//           }

//           .cta-subtitle {
//             width: 100%;
//             max-width: 340px;
//             font-size: 16px;
//             margin-bottom: 20px; /* Sub-title to button gap 20 */
//             align-self: center;
//           }

//           .get-started-btn {
//             /* 40px gap from bottom handled by section padding */
//             padding: 14px 24px;
//             font-size: 18px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default CTA;



// "use client";

// import React from 'react';
// import siteData from '../data/siteData.json';

// const CTA = () => {
//   const { cta } = siteData;

//   return (
//     <section className="cta-section">
//       {/* Revolutionary Badge */}
//       <div className="revolutionary-badge">
//         <span className="badge-text">{cta.badge}</span>
//       </div>

//       {/* Title */}
//       <h2 className="cta-title">
//         {cta.title}
//       </h2>

//       {/* Subtitle */}
//       <p className="cta-subtitle">
//         {cta.subtitle}
//       </p>

//       {/* Get Started Button */}
//       <button className="get-started-btn">
//         {cta.buttonText}
//       </button>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (UNCHANGED) --- */
//         .cta-section {
//           display: flex;
//           padding: 80px 120px;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           align-self: stretch;
//           background: #0F0F0F;
//           width: 100%;
//         }

//         .revolutionary-badge {
//           display: flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; 
//         }

//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//           font-weight: 400;
//         }

//         .cta-title {
//           width: 878px;
//           color: #E5E5E5;
//           text-align: center;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//         }

//         .cta-subtitle {
//           width: 644px;
//           color: #999;
//           text-align: center;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//           line-height: 140%;
//           margin-bottom: 20px;
//         }

//         .get-started-btn {
//           display: flex;
//           padding: 14px 24px;
//           justify-content: center;
//           align-items: center;
//           background: #9DFF3A;
//           color: #000;
//           border: none;
//           cursor: pointer;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//         }

//         /* --- IPHONE RESPONSIVE CODE --- */
//         @media (max-width: 768px) {
//           .cta-section {
//             padding: 40px 20px;
//           }

//           .revolutionary-badge {
//             margin-bottom: 20px;
//           }

//           .cta-title {
//             font-size: 28px;
//             line-height: 110%;
//             letter-spacing: -1.2px;
//             margin-bottom: 20px;
//             width: 100%;
//             max-width: 360px;
//             text-align: center;
//             align-self: center;
//           }

//           .cta-subtitle {
//             width: 100%;
//             max-width: 340px;
//             font-size: 16px;
//             margin-bottom: 20px;
//             align-self: center;
//           }

//           .get-started-btn {
//             padding: 14px 24px;
//             font-size: 18px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default CTA;



// "use client";

// import React from 'react';
// import siteData from '../data/siteData.json';

// const CTA = () => {
//   const { cta } = siteData;

//   return (
//     <section className="cta-section">
//       {/* Revolutionary Badge */}
//       <div className="revolutionary-badge">
//         <span className="badge-text">{cta.badge}</span>
//       </div>

//       {/* Title */}
//       <h2 className="cta-title">
//         {cta.title}
//       </h2>

//       {/* Subtitle */}
//       <p className="cta-subtitle">
//         {cta.subtitle}
//       </p>

//       {/* Get Started Button */}
//       <button className="get-started-btn">
//         {cta.buttonText}
//       </button>

//       <style jsx>{`
//         /* --- Desktop & iPad (768px and above) --- */
//         .cta-section {
//           display: flex;
//           padding: 80px 120px;
//           flex-direction: column;
//           justify-content: center;
//           align-items: center;
//           align-self: stretch;
//           background: #0F0F0F;
//           width: 100%;
//         }

//         .revolutionary-badge {
//           display: flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; 
//         }

//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//           font-weight: 400;
//         }

//         .cta-title {
//           width: 878px;
//           color: #E5E5E5;
//           text-align: center;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//         }

//         .cta-subtitle {
//           width: 644px;
//           color: #999;
//           text-align: center;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//           line-height: 140%;
//           margin-bottom: 20px;
//         }

//         .get-started-btn {
//           display: flex;
//           padding: 14px 24px;
//           justify-content: center;
//           align-items: center;
//           background: #9DFF3A;
//           color: #000;
//           border: none;
//           cursor: pointer;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 18px;
//           font-weight: 400;
//         }

//         /* --- iPad Specific Adjustments --- */
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .cta-section {
//             padding: 80px 40px; /* iPad-க்கு பக்கவாட்டு இடைவெளி குறைக்கப்பட்டுள்ளது */
//           }
//           .cta-title {
//             width: 100%; /* iPad திரைக்குள் அடங்குமாறு */
//             max-width: 700px;
//           }
//           .cta-subtitle {
//             width: 100%;
//             max-width: 600px;
//           }
//         }

//         /* --- iPhone / Mobile Styles (767px and below ONLY) --- */
//         @media (max-width: 767px) {
//           .cta-section {
//             padding: 40px 20px;
//           }

//           .revolutionary-badge {
//             margin-bottom: 20px;
//           }

//           .cta-title {
//             font-size: 28px;
//             line-height: 110%;
//             letter-spacing: -1.2px;
//             margin-bottom: 20px;
//             width: 100%;
//             max-width: 360px;
//             text-align: center;
//             align-self: center;
//           }

//           .cta-subtitle {
//             width: 100%;
//             max-width: 340px;
//             font-size: 16px;
//             margin-bottom: 20px;
//             align-self: center;
//           }

//           .get-started-btn {
//             padding: 14px 24px;
//             font-size: 18px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default CTA;



"use client";

import React from 'react';
import siteData from '../data/siteData.json';

const CTA = () => {
  const { cta } = siteData;

  return (
    <section className="cta-section">
      {/* Revolutionary Badge */}
      <div className="revolutionary-badge">
        <span className="badge-text">{cta.badge}</span>
      </div>

      {/* Title */}
      <h2 className="cta-title">
        {cta.title}
      </h2>

      {/* Subtitle */}
      <p className="cta-subtitle">
        {cta.subtitle}
      </p>

      {/* Get Started Button */}
      <button className="get-started-btn">
        {cta.buttonText}
      </button>

      <style jsx>{`
        /* --- Desktop (1025px and above) --- */
        .cta-section {
          display: flex;
          padding: 80px 120px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          align-self: stretch;
          background: #0F0F0F;
          width: 100%;
        }

        .revolutionary-badge {
          display: flex;
          padding: 12px 20px;
          justify-content: center;
          align-items: center;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          backdrop-filter: blur(20px);
          margin-bottom: 20px; 
        }

        .badge-text {
          color: #9DFF3A;
          font-family: 'Alexandria', sans-serif;
          font-size: 14px;
          font-weight: 400;
        }

        .cta-title {
          width: 878px;
          color: #E5E5E5;
          text-align: center;
          font-family: 'Alexandria', sans-serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 100%;
          text-transform: capitalize;
          margin-bottom: 20px;
        }

        .cta-subtitle {
          width: 644px;
          color: #999;
          text-align: center;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 400;
          line-height: 140%;
          margin-bottom: 20px;
        }

        .get-started-btn {
          display: flex;
          padding: 14px 24px;
          justify-content: center;
          align-items: center;
          background: #9DFF3A;
          color: #000;
          border: none;
          cursor: pointer;
          font-family: 'Alexandria', sans-serif;
          font-size: 18px;
          font-weight: 400;
        }

        /* --- IPAD SPECIFIC (768px to 1024px) --- */
        @media (min-width: 768px) and (max-width: 1024px) {
          .cta-section {
            padding: 40px 40px !important; /* Padding reduced from 80 to 60 */
          }
          .revolutionary-badge {
            margin-bottom: 16px !important; /* Gap reduced from 20 to 16 */
          }
          .cta-title {
            width: 100%; 
            max-width: 700px;
            font-size: 38px !important;    /* Font size reduced from 48 to 38 */
            margin-bottom: 16px !important; /* Gap reduced from 20 to 16 */
          }
          .cta-subtitle {
            width: 100%;
            max-width: 600px;
            font-size: 17px !important;
            margin-bottom: 24px !important; 
          }
        }

        /* --- iPhone / Mobile Styles (767px and below ONLY) --- */
        @media (max-width: 767px) {
          .cta-section {
            padding: 40px 20px;
          }
          .revolutionary-badge {
            margin-bottom: 20px;
          }
          .cta-title {
            font-size: 28px;
            line-height: 110%;
            letter-spacing: -1.2px;
            margin-bottom: 20px;
            width: 100%;
            max-width: 360px;
            text-align: center;
            align-self: center;
          }
          .cta-subtitle {
            width: 100%;
            max-width: 340px;
            font-size: 16px;
            margin-bottom: 20px;
            align-self: center;
          }
          .get-started-btn {
            padding: 14px 24px;
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default CTA;