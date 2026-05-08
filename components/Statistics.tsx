// "use client";

// import React from 'react';

// const Statistics = () => {
//   const statsData = [
//     { value: "2M+", label: "users" },
//     { value: "500k+", label: "Transactions" },
//     { value: "35+", label: "Countries" },
//   ];

//   return (
//     <section className="stats-section">
      
//       {/* 1. Statistics Badge */}
//       <div className="stats-badge">
//         <span>Statistics</span>
//       </div>

//       {/* 2. Title */}
//       <h2 className="stats-title">
//         Completely Leverage Product
//       </h2>

//       {/* 3. Subtitle */}
//       <p className="stats-subtitle">
//         Leading the way in blockchain innovation, we are redefining how the world connects, secures, and transacts, bringing a new era of decentralized technology.
//       </p>

//       {/* 4. Stats Row */}
//       <div className="stats-container">
//         {statsData.map((stat, index) => (
//           <div key={index} className="stat-item">
//             <h3 className="stat-value">{stat.value}</h3>
//             <p className="stat-label">{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         /* --- Desktop Default Styles (மாற்றம் இல்லை) --- */
//         .stats-section {
//           background: #0F0F0F;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           padding: 120px 120px;
//           margin-top: 80px; /* Desktop section gap */
//         }

//         .stats-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; /* Badge to Title desktop */
//         }
//         .stats-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .stats-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           text-align: center;
//           margin: 0 0 20px 0; /* Title to Subtitle desktop */
//           line-height: 100%;
//         }

//         .stats-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           text-align: center;
//           max-width: 644px;
//           margin: 0 0 72px 0; /* Subtitle to Stats desktop */
//           line-height: 140%;
//         }

//         .stats-container {
//           display: flex;
//           flex-direction: row;
//           gap: 46px;
//           justify-content: center;
//           width: 100%;
//         }

//         .stat-item {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 12px;
//         }

//         .stat-value {
//           color: #9DFF3A;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           margin: 0;
//           line-height: 100%;
//         }

//         .stat-label {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 20px;
//           margin: 0;
//         }

//         /* --- iPhone / Mobile Styles (ONLY) --- */
//         @media (max-width: 768px) {
//           .stats-section {
//             padding: 40px 20px !important; /* Countries-க்கு கீழ 40px மற்றும் செக்ஷன் ஆரம்பத்தில் 40px */
//             margin-top: 40px !important; /* மேல உள்ள செக்ஷனுக்கும் இதுக்கும் 40px gap */
//           }

//           .stats-badge {
//             margin-bottom: 16px !important; /* Badge to Title gap 16px */
//           }

//           .stats-title {
//             font-size: 28px;
//             width: 304px;
//             margin-bottom: 16px !important; /* Title to Subtitle gap 16px */
//           }

//           .stats-subtitle {
//             font-size: 14px;
//             max-width: 340px;
//             margin-bottom: 32px !important; /* Subtitle to 2M+ gap 32px */
//           }

//           .stats-container {
//             flex-direction: column !important;
//             gap: 24px !important; /* Users to 500k+ gap 24px */
//           }

//           .stat-item {
//             gap: 12px !important; /* 2M+ to Users gap 12px */
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Statistics;



// "use client";

// import React from 'react';
// import siteData from '../data/siteData.json';

// const Statistics = () => {
//   const { statistics } = siteData;

//   return (
//     <section className="stats-section">
      
//       {/* 1. Statistics Badge */}
//       <div className="stats-badge">
//         <span>{statistics.badge}</span>
//       </div>

//       {/* 2. Title */}
//       <h2 className="stats-title">
//         {statistics.title}
//       </h2>

//       {/* 3. Subtitle */}
//       <p className="stats-subtitle">
//         {statistics.subtitle}
//       </p>

//       {/* 4. Stats Row */}
//       <div className="stats-container">
//         {statistics.statsList.map((stat, index) => (
//           <div key={index} className="stat-item">
//             <h3 className="stat-value">{stat.value}</h3>
//             <p className="stat-label">{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         /* --- Desktop Default Styles (மாற்றம் இல்லை) --- */
//         .stats-section {
//           background: #0F0F0F;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           padding: 120px 120px;
//           margin-top: 80px; /* Desktop section gap */
//         }

//         .stats-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px; /* Badge to Title desktop */
//         }
//         .stats-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .stats-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           text-align: center;
//           margin: 0 0 20px 0; /* Title to Subtitle desktop */
//           line-height: 100%;
//         }

//         .stats-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           text-align: center;
//           max-width: 644px;
//           margin: 0 0 72px 0; /* Subtitle to Stats desktop */
//           line-height: 140%;
//         }

//         .stats-container {
//           display: flex;
//           flex-direction: row;
//           gap: 46px;
//           justify-content: center;
//           width: 100%;
//         }

//         .stat-item {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 12px;
//         }

//         .stat-value {
//           color: #9DFF3A;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           margin: 0;
//           line-height: 100%;
//         }

//         .stat-label {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 20px;
//           margin: 0;
//         }

//         /* --- iPhone / Mobile Styles (ONLY) --- */
//         @media (max-width: 768px) {
//           .stats-section {
//             padding: 40px 20px !important; 
//             margin-top: 40px !important;
//           }

//           .stats-badge {
//             margin-bottom: 16px !important;
//           }

//           .stats-title {
//             font-size: 28px;
//             width: 304px;
//             margin-bottom: 16px !important;
//           }

//           .stats-subtitle {
//             font-size: 14px;
//             max-width: 340px;
//             margin-bottom: 32px !important;
//           }

//           .stats-container {
//             flex-direction: column !important;
//             gap: 24px !important;
//           }

//           .stat-item {
//             gap: 12px !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Statistics;


// "use client";

// import React from 'react';
// import siteData from '../data/siteData.json';

// const Statistics = () => {
//   const { statistics } = siteData;

//   return (
//     <section className="stats-section">
      
//       {/* 1. Statistics Badge */}
//       <div className="stats-badge">
//         <span>{statistics.badge}</span>
//       </div>

//       {/* 2. Title */}
//       <h2 className="stats-title">
//         {statistics.title}
//       </h2>

//       {/* 3. Subtitle */}
//       <p className="stats-subtitle">
//         {statistics.subtitle}
//       </p>

//       {/* 4. Stats Row */}
//       <div className="stats-container">
//         {statistics.statsList.map((stat, index) => (
//           <div key={index} className="stat-item">
//             <h3 className="stat-value">{stat.value}</h3>
//             <p className="stat-label">{stat.label}</p>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         /* --- Desktop & iPad (768px and above) --- */
//         .stats-section {
//           background: #0F0F0F;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           padding: 120px 120px;
//           margin-top: 80px; 
//         }

//         .stats-badge {
//           display: inline-flex;
//           padding: 12px 20px;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px;
//         }
//         .stats-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

//         .stats-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           font-weight: 400;
//           text-align: center;
//           margin: 0 0 20px 0;
//           line-height: 100%;
//         }

//         .stats-subtitle {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 18px;
//           text-align: center;
//           max-width: 644px;
//           margin: 0 0 72px 0;
//           line-height: 140%;
//         }

//         .stats-container {
//           display: flex;
//           flex-direction: row; /* iPad-லும் வரிசையாக இருக்கும் */
//           gap: 72px;
//           justify-content: center;
//           width: 100%;
//         }

//         .stat-item {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 12px;
//         }

//         .stat-value {
//           color: #9DFF3A;
//           font-family: 'Alexandria';
//           font-size: 48px;
//           margin: 0;
//           line-height: 100%;
//         }

//         .stat-label {
//           color: #999;
//           font-family: 'Inter';
//           font-size: 20px;
//           margin: 0;
//         }

//         /* iPad Portrait-ல் பேடிங் சற்று அதிகமாக இருந்தால் மட்டும் குறைக்கும் வழி (Optional) */
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .stats-section {
//             padding: 100px 40px; /* iPad அகலத்திற்கு ஏற்ப ஓரங்களில் இடைவெளியைக் குறைத்துள்ளேன் */
//           }
//         }

//         /* --- iPhone / Mobile Styles (767px and below ONLY) --- */
//         @media (max-width: 767px) {
//           .stats-section {
//             padding: 40px 20px !important; 
//             margin-top: 40px !important;
//           }

//           .stats-badge {
//             margin-bottom: 16px !important;
//           }

//           .stats-title {
//             font-size: 28px;
//             width: 304px;
//             margin-bottom: 16px !important;
//           }

//           .stats-subtitle {
//             font-size: 14px;
//             max-width: 340px;
//             margin-bottom: 32px !important;
//           }

//           .stats-container {
//             flex-direction: column !important; /* மொபைலில் மட்டும் ஸ்டேக் ஆகும் */
//             gap: 24px !important;
//           }

//           .stat-item {
//             gap: 12px !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Statistics;


"use client";

import React from 'react';
import siteData from '../data/siteData.json';

const Statistics = () => {
  const { statistics } = siteData;

  return (
    <section className="stats-section">
      
      {/* 1. Statistics Badge */}
      <div className="stats-badge">
        <span>{statistics.badge}</span>
      </div>

      {/* 2. Title */}
      <h2 className="stats-title">
        {statistics.title}
      </h2>

      {/* 3. Subtitle */}
      <p className="stats-subtitle">
        {statistics.subtitle}
      </p>

      {/* 4. Stats Row */}
      <div className="stats-container">
        {statistics.statsList.map((stat, index) => (
          <div key={index} className="stat-item">
            <h3 className="stat-value">{stat.value}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        /* --- Desktop (1025px and above) --- */
        .stats-section {
          background: #0F0F0F;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          padding: 120px 120px;
          margin-top: 80px; 
        }

        .stats-badge {
          display: inline-flex;
          padding: 12px 20px;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          backdrop-filter: blur(20px);
          margin-bottom: 20px;
        }
        .stats-badge span { color: #9DFF3A; font-family: 'Alexandria'; font-size: 14px; }

        .stats-title {
          color: #E5E5E5;
          font-family: 'Alexandria';
          font-size: 48px;
          font-weight: 400;
          text-align: center;
          margin: 0 0 20px 0;
          line-height: 100%;
        }

        .stats-subtitle {
          color: #999;
          font-family: 'Inter';
          font-size: 18px;
          text-align: center;
          max-width: 644px;
          margin: 0 0 72px 0;
          line-height: 140%;
        }

        .stats-container {
          display: flex;
          flex-direction: row;
          gap: 72px;
          justify-content: center;
          width: 100%;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .stat-value {
          color: #9DFF3A;
          font-family: 'Alexandria';
          font-size: 48px;
          margin: 0;
          line-height: 100%;
        }

        .stat-label {
          color: #999;
          font-family: 'Inter';
          font-size: 20px;
          margin: 0;
        }

        /* --- IPAD SPECIFIC (768px to 1024px) --- */
        @media (min-width: 768px) and (max-width: 1024px) {
          .stats-section {
            padding: 80px 40px !important; /* Padding reduced from 120 to 80 */
            margin-top: 60px !important;   /* Margin reduced from 80 to 60 */
          }
          .stats-title {
            font-size: 44px !important;    /* Font size reduced for iPad */
            margin-bottom: 16px !important;
          }
          .stats-subtitle {
            font-size: 16px !important;
            margin-bottom: 48px !important; /* Gap to stats reduced from 72 to 48 */
            max-width: 550px !important;
          }
          .stats-container {
            gap: 40px !important;          /* Gap between items reduced from 72 to 40 */
          }
          .stat-value {
            font-size: 36px !important;    /* Stat number size reduced */
          }
          .stat-label {
            font-size: 16px !important;
          }
        }

        /* --- IPHONE / Mobile (767px and below) --- */
        @media (max-width: 767px) {
          .stats-section {
            padding: 40px 20px !important; 
            margin-top: 40px !important;
          }
          .stats-badge { margin-bottom: 16px !important; }
          .stats-title { font-size: 28px; width: 304px; margin-bottom: 16px !important; }
          .stats-subtitle { font-size: 14px; max-width: 340px; margin-bottom: 32px !important; }
          .stats-container { flex-direction: column !important; gap: 24px !important; }
          .stat-item { gap: 12px !important; }
        }
      `}</style>
    </section>
  );
};

export default Statistics;