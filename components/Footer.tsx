// "use client";

// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="footer-container">
//       {/* Main Links Row */}
//       <div className="links-row">
        
//         {/* 1. Logo/Brand Column */}
//         <div className="footer-column brand-col">
//           <div className="logo-group">
//             <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <circle cx="16" cy="16" r="16" fill="#9DFF3A"/>
//               <path d="M18.5 8L10 18.5H16L13.5 24L22 13.5H16L18.5 8Z" fill="black"/>
//             </svg>
//             <span className="brand-name">NeoFi</span>
//           </div>
//         </div>

//         {/* 2. Quick Links Column */}
//         <div className="footer-column link-col">
//           <h3 className="column-subtitle">Quick links</h3>
//           <div className="link-items">
//             <a href="#">Home</a>
//             <a href="#">Features</a>
//             <a href="#">Community</a>
//             <a href="#">Support</a>
//           </div>
//         </div>

//         {/* 3. Help Column */}
//         <div className="footer-column link-col">
//           <h3 className="column-subtitle">Help</h3>
//           <div className="link-items">
//             <a href="#">Help Centre</a>
//             <a href="#">FAQ</a>
//             <a href="#">Forum</a>
//           </div>
//         </div>

//         {/* 4. Social Media Column */}
//         <div className="footer-column social-media-col">
//           <h3 className="column-subtitle">Social Media</h3>
//           <div className="link-items">
//             <a href="#">Facebook</a>
//             <a href="#">Instagram</a>
//             <a href="#">LinkedIn</a>
//           </div>
//         </div>

//         {/* 5. Mailing List Column */}
//         <div className="mailing-column">
//           <h3 className="mailing-title">Join our mailing list for updates</h3>
//           <div className="email-input-wrapper">
//             <div className="input-with-arrow">
//               <span className="placeholder-text">Your email address</span>
//               <div className="green-arrow-circle">
//                 <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//                 </svg>
//               </div>
//             </div>
//             <div className="email-underline"></div>
//           </div>
//         </div>
//       </div>

//       {/* Copyright Bar */}
//       <div className="copyright-bar">
//         <p>© 2025. All rights reserved.</p>
//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES (Unchanged) --- */
//         .footer-container {
//           background: #000;
//           padding: 80px 120px 40px 120px;
//           display: flex;
//           flex-direction: column;
//           align-items: flex-start;
//           width: 100%;
//           box-sizing: border-box;
//           overflow-x: hidden;
//         }

//         .links-row {
//           display: flex;
//           padding-top: 40px;
//           padding-bottom: 20px;
//           align-items: flex-start;
//           gap: 126px; 
//           align-self: stretch;
//           justify-content: flex-start;
//         }

//         .footer-column {
//           display: flex;
//           flex-direction: column;
//         }

//         .logo-group {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }
//         .brand-name {
//           color: #FFF;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 22px;
//           font-weight: 500;
//         }

//         .column-subtitle {
//           color: #E5E5E5;
//           font-family: 'Inter', sans-serif;
//           font-size: 20px;
//           font-weight: 400;
//           line-height: 140%;
//           margin-bottom: 24px;
//           white-space: nowrap;
//         }

//         .link-items {
//           display: flex;
//           flex-direction: column;
//           gap: 8px;
//         }
//         .link-items a {
//           color: #999;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//           font-weight: 400;
//           text-decoration: none;
//         }

//         .mailing-column {
//           display: flex;
//           flex-direction: column;
//         }
//         .mailing-title {
//           width: 198px;
//           color: #D8D8D8;
//           font-family: 'Inter', sans-serif;
//           font-size: 20px;
//           font-weight: 400;
//           line-height: 140%;
//           margin-bottom: 32px;
//         }

//         .email-input-wrapper {
//           display: flex;
//           flex-direction: column;
//           width: 385px;
//         }

//         .input-with-arrow {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 16px; 
//         }

//         .placeholder-text {
//           color: #999999;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//         }

//         .green-arrow-circle {
//           width: 40px;
//           height: 40px;
//           background: #9DFF3A;
//           border-radius: 50%;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           cursor: pointer;
//         }

//         .email-underline {
//           width: 100%;
//           height: 0.5px;
//           background: #999;
//         }

//         .copyright-bar {
//           display: flex;
//           padding: 20px 0;
//           justify-content: center;
//           align-items: center;
//           width: 100%;
//           margin-top: 20px;
//         }

//         .copyright-bar p {
//           color: #999;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 12px;
//           font-weight: 400;
//         }

//         @media (max-width: 1300px) {
//           .links-row { gap: 60px; }
//         }

//         /* --- IPAD SPECIFIC ALIGNMENT (768px to 1024px) --- */
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .footer-container {
//             padding: 60px 40px;
//             align-items: flex-start; /* Left aligned for professional iPad look */
//           }

//           .links-row {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr); /* 3 Columns for Links */
//             gap: 40px;
//             padding-bottom: 40px;
//           }

//           .brand-col {
//             grid-column: span 3; /* Logo spans full width on top */
//             margin-bottom: 20px;
//           }

//           .mailing-column {
//             grid-column: span 3; /* Mailing list spans full width below links */
//             margin-top: 20px;
//           }

//           .email-input-wrapper {
//              width: 100%; /* Spans full width of iPad */
//           }

//           .column-subtitle, .link-items {
//             text-align: left;
//           }
          
//           .copyright-bar {
//             justify-content: flex-start;
//           }
//         }

//         /* --- IPHONE ONLY (Remains exactly as your previous code) --- */
//         @media (max-width: 767px) {
//           .footer-container {
//             padding: 40px 24px 20px 24px;
//             align-items: center;
//           }

//           .links-row {
//             flex-direction: column;
//             align-items: center;
//             gap: 0px; 
//             padding-top: 0px;
//             padding-bottom: 0px;
//           }

//           .brand-col {
//             margin-bottom: 40px;
//             align-items: center;
//           }

//           .footer-column {
//             align-items: center;
//             margin-bottom: 50px; 
//             text-align: center;
//           }

//           .social-media-col {
//             margin-bottom: 40px !important;
//           }

//           .column-subtitle {
//             text-align: center;
//             margin-bottom: 16px;
//             white-space: normal;
//           }

//           .link-items {
//             align-items: center;
//             gap: 8px;
//           }

//           .mailing-column {
//             align-self: stretch;
//             align-items: flex-start;
//             width: 100%;
//             margin-bottom: 0px;
//           }

//           .mailing-title {
//             width: 100% !important;
//             text-align: left;
//             font-size: 20px;
//             margin-bottom: 32px;
//           }

//           .email-input-wrapper {
//             width: 100% !important;
//           }

//           .copyright-bar {
//             margin-top: 24px;
//             padding: 10px 0;
//           }

//           .copyright-bar p {
//             font-size: 12px;
//           }
//         }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;


"use client";

import React from 'react';
import siteData from '../data/siteData.json';

const Footer = () => {
  const { footer } = siteData;

  return (
    <footer className="footer-container">
      {/* Main Links Row */}
      <div className="links-row">
        
        {/* 1. Logo/Brand Column */}
        <div className="footer-column brand-col">
          <div className="logo-group">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#9DFF3A"/>
              <path d="M18.5 8L10 18.5H16L13.5 24L22 13.5H16L18.5 8Z" fill="black"/>
            </svg>
            <span className="brand-name">{footer.brandName}</span>
          </div>
        </div>

        {/* 2. Dynamic Links Columns (Quick Links, Help, Social Media) */}
        {footer.sections.map((section, idx) => (
          <div key={idx} className="footer-column link-col">
            <h3 className="column-subtitle">{section.title}</h3>
            <div className="link-items">
              {section.links.map((link, lIdx) => (
                <a key={lIdx} href={link.href}>{link.label}</a>
              ))}
            </div>
          </div>
        ))}

        {/* 5. Mailing List Column */}
        <div className="mailing-column">
          <h3 className="mailing-title">{footer.mailingList.title}</h3>
          <div className="email-input-wrapper">
            <div className="input-with-arrow">
              <span className="placeholder-text">{footer.mailingList.placeholder}</span>
              <div className="green-arrow-circle">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <div className="email-underline"></div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="copyright-bar">
        <p>{footer.copyright}</p>
      </div>

      <style jsx>{`
        .footer-container {
          background: #000;
          padding: 80px 120px 40px 120px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .links-row {
          display: flex;
          padding-top: 40px;
          padding-bottom: 20px;
          align-items: flex-start;
          gap: 126px; 
          align-self: stretch;
          justify-content: flex-start;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-name {
          color: #FFF;
          font-family: 'Alexandria', sans-serif;
          font-size: 22px;
          font-weight: 500;
        }

        .column-subtitle {
          color: #E5E5E5;
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 400;
          line-height: 140%;
          margin-bottom: 24px;
          white-space: nowrap;
        }

        .link-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .link-items a {
          color: #999;
          font-family: 'Alexandria', sans-serif;
          font-size: 14px;
          font-weight: 400;
          text-decoration: none;
        }

        .mailing-column {
          display: flex;
          flex-direction: column;
        }
        .mailing-title {
          width: 198px;
          color: #D8D8D8;
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 400;
          line-height: 140%;
          margin-bottom: 32px;
        }

        .email-input-wrapper {
          display: flex;
          flex-direction: column;
          width: 385px;
        }

        .input-with-arrow {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px; 
        }

        .placeholder-text {
          color: #999999;
          font-family: 'Alexandria', sans-serif;
          font-size: 14px;
        }

        .green-arrow-circle {
          width: 40px;
          height: 40px;
          background: #9DFF3A;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
        }

        .email-underline {
          width: 100%;
          height: 0.5px;
          background: #999;
        }

        .copyright-bar {
          display: flex;
          padding: 20px 0;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin-top: 20px;
        }

        .copyright-bar p {
          color: #999;
          font-family: 'Alexandria', sans-serif;
          font-size: 12px;
          font-weight: 400;
        }

        @media (max-width: 1300px) {
          .links-row { gap: 60px; }
        }

        @media (min-width: 768px) and (max-width: 1024px) {
          .footer-container { padding: 60px 40px; align-items: flex-start; }
          .links-row {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px;
            padding-bottom: 40px;
          }
          .brand-col { grid-column: span 3; margin-bottom: 20px; }
          .mailing-column { grid-column: span 3; margin-top: 20px; }
          .email-input-wrapper { width: 100%; }
          .column-subtitle, .link-items { text-align: left; }
          .copyright-bar { justify-content: flex-start; }
        }

        @media (max-width: 767px) {
          .footer-container { padding: 40px 24px 20px 24px; align-items: center; }
          .links-row { flex-direction: column; align-items: center; gap: 0px; padding-top: 0px; padding-bottom: 0px; }
          .brand-col { margin-bottom: 40px; align-items: center; }
          .footer-column { align-items: center; margin-bottom: 50px; text-align: center; }
          .social-media-col { margin-bottom: 40px !important; }
          .column-subtitle { text-align: center; margin-bottom: 16px; white-space: normal; }
          .link-items { align-items: center; gap: 8px; }
          .mailing-column { align-self: stretch; align-items: flex-start; width: 100%; margin-bottom: 0px; }
          .mailing-title { width: 100% !important; text-align: left; font-size: 20px; margin-bottom: 32px; }
          .email-input-wrapper { width: 100% !important; }
          .copyright-bar { margin-top: 24px; padding: 10px 0; }
          .copyright-bar p { font-size: 12px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;


