// "use client";

// import React, { useState } from 'react';
// import Image from 'next/image';

// const FAQ = () => {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const faqData = [
//     { 
//         question: "What is NexoFi, and how does it work?",
//         answer: "NexoFi is a decentralized financial platform that uses advanced blockchain technology to provide secure, transparent, and efficient asset management for all users."
//     },
//     { 
//         question: "How is blockchain related to cryptocurrency?",
//         answer: "Blockchain is the distributed ledger technology that records all cryptocurrency transactions, ensuring security and decentralization without the need for a central bank."
//     },
//     { 
//         question: "Is Blockchain technology secure?",
//         answer: "Yes, its cryptographic nature and decentralized consensus mechanisms make it one of the most secure ways to store and transfer digital data today."
//     },
//     { 
//         question: "How does blockchain enhance security?",
//         answer: "By removing single points of failure and using immutable records, blockchain prevents unauthorized changes and ensures data integrity."
//     },
//     { 
//         question: "Can blockchain be hacked?",
//         answer: "While no system is 100% immune, hacking a decentralized blockchain requires enormous computing power (51% attack), making it practically impossible for major networks."
//     },
//     { 
//         question: "How can i implement blockchain in my industry?",
//         answer: "Blockchain can be used for supply chain tracking, smart contracts in legal/real estate, and secure identity management across various sectors."
//     }
//   ];

//   const toggleFAQ = (index: number) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   return (
//     /* 1. Outer Wrapper - 80px Side Gap */
//     <section className="faq-outer-wrapper">
      
//       {/* 2. Main Box - 80px 217px Padding */}
//       <div className="faq-main-box">
        
//         {/* Header - டைட்டிலும் பாக்ஸ்களும் ஒரே அகலத்தில் இருக்க max-width நீக்கப்பட்டுள்ளது */}
//         <div className="faq-header-info">
//           <div className="faq-badge">
//             <span className="badge-text">FAQ</span>
//           </div>
//           <h2 className="faq-title">Get Answers To Common Questions</h2>
//           <p className="faq-subtitle">
//             From basics to advanced topics, find everything you need to know right here. Let us help you simplify the process and find the clarity you&apos;re looking
//           </p>
//         </div>

//         {/* FAQ List - 72px gap-க்கு பிறகு தொடங்குகிறது */}
//         <div className="faq-list">
//           {faqData.map((item, index) => (
//             <div 
//               key={index} 
//               className="faq-box"
//               onClick={() => toggleFAQ(index)}
//             >
//               <div className="faq-header">
//                   <span className="question-text">{item.question}</span>
//                   <div className={`icon-container ${openIndex === index ? 'rotate' : ''}`}>
//                     <Image 
//                         src="/Plus.svg" 
//                         alt="plus icon"
//                         width={20}
//                         height={20}
//                     />
//                   </div>
//               </div>
//               <div className={`faq-answer ${openIndex === index ? 'show' : ''}`}>
//                   <p>{item.answer}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES --- */
        
//         .faq-outer-wrapper {
//           background: #000;
//           width: 100%;
//           display: flex;
//           justify-content: center;
//           padding: 0 80px; 
//           box-sizing: border-box;
//         }

//         .faq-main-box {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           max-width: 1440px; /* Figma Standard Width */
//           padding: 80px 217px; 
//           box-sizing: border-box;
//         }

//         .faq-header-info {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           width: 100%; 
//           margin-bottom: 72px; /* 72px GAP between header and boxes */
//         }

//         .faq-badge {
//           display: flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(255, 255, 255, 0.04);
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; 
//         }

//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//         }

//         .faq-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//           letter-spacing: -1.2px;
//           width: 100%; /* Title follows the same boundary as boxes */
//         }

//         .faq-subtitle {
//           color: #999;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           width: 100%;
//           max-width: 800px; /* சப்டைட்டில் மட்டும் சற்று நடுவில் இருக்க */
//           line-height: 140%;
//         }

//         .faq-list {
//           display: flex;
//           flex-direction: column;
//           width: 100%; /* பாக்ஸ்கள் டைட்டில் அகலத்திற்கு நேராக இருக்கும் */
//           gap: 30px; 
//         }

//         .faq-box {
//           display: flex;
//           padding: 16px 20px;
//           flex-direction: column;
//           border: 1px solid #2E2E2E;
//           cursor: pointer;
//           width: 100%;
//           box-sizing: border-box;
//         }

//         .faq-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           width: 100%;
//         }

//         .question-text {
//           flex: 1;
//           color: #E5E5E5;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 16px;
//         }

//         .icon-container {
//           width: 20px;
//           height: 20px;
//           transition: transform 0.3s ease;
//         }
//         .icon-container.rotate { transform: rotate(45deg); }

//         .faq-answer {
//           max-height: 0;
//           overflow: hidden;
//           transition: all 0.3s ease;
//         }
//         .faq-answer.show {
//           max-height: 300px;
//           margin-top: 16px;
//         }
//         .faq-answer p {
//           color: #999;
//           font-family: 'Inter', sans-serif;
//           font-size: 15px;
//           line-height: 150%;
//         }

//         /* --- RESPONSIVE ADJUSTMENTS --- */
//         @media (max-width: 1300px) {
//           .faq-main-box { padding: 80px 100px; } 
//           .faq-outer-wrapper { padding: 0 40px; }
//         }

//         @media (max-width: 1024px) {
//           .faq-outer-wrapper { padding: 0 20px; }
//           .faq-main-box { padding: 60px 40px; }
//         }

//         @media (max-width: 768px) {
//           .faq-outer-wrapper { padding: 0; }
//           .faq-main-box { padding: 40px 20px; }
//           .faq-header-info { margin-bottom: 32px; }
//           .faq-title { font-size: 28px; }
//           .faq-subtitle { font-size: 16px; }
//           .faq-list { gap: 16px; }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default FAQ;


"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const { faq } = siteData;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-outer-wrapper">
      
      <div className="faq-main-box">
        
        <div className="faq-header-info">
          <div className="faq-badge">
            <span className="badge-text">{faq.badge}</span>
          </div>
          <h2 className="faq-title">{faq.title}</h2>
          <p className="faq-subtitle">
            {faq.subtitle}
          </p>
        </div>

        <div className="faq-list">
          {faq.questions.map((item, index) => (
            <div 
              key={index} 
              className="faq-box"
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-header">
                  <span className="question-text">{item.question}</span>
                  <div className={`icon-container ${openIndex === index ? 'rotate' : ''}`}>
                    <Image 
                        src="/Plus.svg" 
                        alt="plus icon"
                        width={20}
                        height={20}
                    />
                  </div>
              </div>
              <div className={`faq-answer ${openIndex === index ? 'show' : ''}`}>
                  <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        /* --- DESKTOP STYLES --- */
        .faq-outer-wrapper {
          background: #000;
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 0 80px; 
          box-sizing: border-box;
        }

        .faq-main-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 1440px;
          padding: 80px 217px; 
          box-sizing: border-box;
        }

        .faq-header-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%; 
          margin-bottom: 72px;
        }

        .faq-badge {
          display: flex;
          padding: 12px 20px;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(20px);
          margin-bottom: 20px; 
        }

        .badge-text {
          color: #9DFF3A;
          font-family: 'Alexandria', sans-serif;
          font-size: 14px;
        }

        .faq-title {
          color: #E5E5E5;
          font-family: 'Alexandria', sans-serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 100%;
          text-transform: capitalize;
          margin-bottom: 20px;
          letter-spacing: -1.2px;
          width: 100%;
        }

        .faq-subtitle {
          color: #999;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          width: 100%;
          max-width: 800px;
          line-height: 140%;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          width: 100%;
          gap: 30px; 
        }

        .faq-box {
          display: flex;
          padding: 16px 20px;
          flex-direction: column;
          border: 1px solid #2E2E2E;
          cursor: pointer;
          width: 100%;
          box-sizing: border-box;
        }

        .faq-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .question-text {
          flex: 1;
          color: #E5E5E5;
          font-family: 'Alexandria', sans-serif;
          font-size: 16px;
        }

        .icon-container {
          width: 20px;
          height: 20px;
          transition: transform 0.3s ease;
        }
        .icon-container.rotate { transform: rotate(45deg); }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .faq-answer.show {
          max-height: 300px;
          margin-top: 16px;
        }
        .faq-answer p {
          color: #999;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          line-height: 150%;
        }

        @media (max-width: 1300px) {
          .faq-main-box { padding: 80px 100px; } 
          .faq-outer-wrapper { padding: 0 40px; }
        }

        @media (max-width: 1024px) {
          .faq-outer-wrapper { padding: 0 20px; }
          .faq-main-box { padding: 60px 40px; }
        }

        @media (max-width: 768px) {
          .faq-outer-wrapper { padding: 0; }
          .faq-main-box { padding: 40px 20px; }
          .faq-header-info { margin-bottom: 32px; }
          .faq-title { font-size: 28px; }
          .faq-subtitle { font-size: 16px; }
          .faq-list { gap: 16px; }
        }
      `}</style>
    </section>
  );
};

export default FAQ;