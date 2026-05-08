// "use client";

// import Image from 'next/image';

// interface TestimonialItem {
//   name: string;
//   role: string;
//   text: string;
//   avatar: string;
// }

// const Testimonial = () => {
//   const testimonialsRow1: TestimonialItem[] = [
//     { name: "Kathryn Murphy", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Eleanor Pena", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Darrell Steward", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Bessie Cooper", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//   ];

//   const testimonialsRow2: TestimonialItem[] = [
//     { name: "Jerome Bell", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Guy Hawkins", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Jerome Bell", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//     { name: "Kathryn Murphy", role: "Co-founder", text: "“AI streamlines international client coordination by scheduling emails for optimal inbox timing.”", avatar: "/Ellipse 18.svg" },
//   ];

//   return (
//     <section className="main-container">
//       <div className="header-content">
//         {/* Testimonial Badge */}
//         <div className="testimonial-badge">
//           <span className="badge-text">Testimonial</span>
//         </div>

//         {/* Title - Forced to one line */}
//         <h2 className="main-title">Trusted by Innovators</h2>

//         {/* Subtitle */}
//         <p className="sub-description">
//           Secure your digital assets with the peace of mind that comes from knowing you are protected by the best technology in the blockchain space.
//         </p>
//       </div>

//       {/* Marquee Section */}
//       <div className="marquee-section">
//         {/* Row 1 - Always Visible */}
//         <div className="flex whitespace-nowrap animate-marquee">
//           {[...testimonialsRow1, ...testimonialsRow1].map((item, index) => (
//             <TestimonialCard key={index} item={item} />
//           ))}
//         </div>

//         {/* Row 2 - Hidden on iPhone (Portrait & Landscape) */}
//         <div className="flex whitespace-nowrap animate-marquee-reverse desktop-only-row">
//           {[...testimonialsRow2, ...testimonialsRow2].map((item, index) => (
//             <TestimonialCard key={index} item={item} />
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         /* --- DESKTOP STYLES --- */
//         .main-container {
//           background: #0F0F0F;
//           padding: 80px 0;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           overflow: hidden;
//         }
//         .header-content {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           padding: 0 20px;
//         }
//         .testimonial-badge {
//           display: flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(46, 46, 46, 0.1);
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px;
//         }
//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//         }
//         .main-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//         }
//         .sub-description {
//           color: #999;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           line-height: 140%;
//           max-width: 644px;
//           margin-bottom: 72px;
//         }
//         .marquee-section {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//           width: 100%;
//         }

//         /* --- IPAD & MOBILE SHARED STYLES --- */
//         @media (max-width: 1024px) {
//           .sub-description {
//              width: 90%;
//           }
//         }

//         @media (max-width: 768px) {
//           .main-container {
//             padding: 40px 20px;
//           }
//           .testimonial-badge {
//             margin-bottom: 16px;
//           }
//           .main-title {
//             font-size: 28px;
//             margin-bottom: 16px;
//             white-space: nowrap;
//             width: 100%;
//           }
//           .sub-description {
//             font-size: 16px;
//             margin-bottom: 32px;
//             width: 100%;
//           }
//         }

//         /* --- IPHONE ONLY (Hiding second row even on Rotate/Landscape) --- */
//         /* Targets portrait and landscape phones by height check */
//         @media (max-width: 500px), (max-height: 500px) and (max-width: 950px) {
//           .desktop-only-row {
//             display: none !important; 
//           }
//           .marquee-section {
//             gap: 0px; 
//           }
//         }

//         /* Animations */
//         @keyframes marquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }
//         @keyframes marquee-reverse {
//           0% { transform: translateX(-50%); }
//           100% { transform: translateX(0); }
//         }
//         .animate-marquee {
//           display: flex;
//           width: fit-content;
//           animation: marquee 40s linear infinite;
//         }
//         .animate-marquee-reverse {
//           display: flex;
//           width: fit-content;
//           animation: marquee-reverse 40s linear infinite;
//         }
//       `}</style>
//     </section>
//   );
// };

// const TestimonialCard = ({ item }: { item: TestimonialItem }) => (
//   <div className="box-card">
//     <p className="testimonial-text">{item.text}</p>
//     <div className="profile-row">
//       <div className="avatar-img">
//         <Image src={item.avatar} alt={item.name} fill className="object-cover" />
//       </div>
//       <div className="name-col">
//         <span className="user-name">{item.name}</span>
//         <span className="user-role">{item.role}</span>
//       </div>
//     </div>

//     <style jsx>{`
//       .box-card {
//         display: flex;
//         width: 373px;
//         padding: 32px;
//         flex-direction: column;
//         align-items: flex-start;
//         gap: 32px;
//         border-radius: 16px;
//         border: 1px solid #4D4D4D;
//         background: #000;
//         backdrop-filter: blur(4.59px);
//         margin-right: 20px;
//         flex-shrink: 0;
//       }
//       .testimonial-text {
//         align-self: stretch;
//         color: #EDEDF2;
//         font-family: 'Alexandria', sans-serif;
//         font-size: 16px;
//         white-space: normal;
//       }
//       .profile-row {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//       }
//       .avatar-img {
//         width: 40px;
//         height: 40px;
//         border-radius: 48px;
//         overflow: hidden;
//         position: relative;
//         background: #D0CFDE;
//       }
//       .name-col {
//         display: flex;
//         flex-direction: column;
//       }
//       .user-name {
//         font-family: 'Alexandria', sans-serif;
//         font-size: 14px;
//         background: linear-gradient(0deg, #FFF 0%, #FFF 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//       }
//       .user-role {
//         color: #4D4D4D;
//         font-family: 'Alexandria', sans-serif;
//         font-size: 12px;
//       }

//       @media (max-width: 768px) {
//         .box-card {
//           width: 343px; 
//           padding: 32px;
//           gap: 24px;
//           margin-right: 16px;
//         }
//         .avatar-img {
//           width: 48px; 
//           height: 48px;
//         }
//       }
//     `}</style>
//   </div>
// );

// export default Testimonial;



// "use client";

// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// interface TestimonialItem {
//   name: string;
//   role: string;
//   text: string;
//   avatar: string;
// }

// const Testimonial = () => {
//   const { testimonials } = siteData;

//   return (
//     <section className="main-container">
//       <div className="header-content">
//         {/* Testimonial Badge */}
//         <div className="testimonial-badge">
//           <span className="badge-text">{testimonials.badge}</span>
//         </div>

//         {/* Title */}
//         <h2 className="main-title">{testimonials.title}</h2>

//         {/* Subtitle */}
//         <p className="sub-description">
//           {testimonials.subtitle}
//         </p>
//       </div>

//       {/* Marquee Section */}
//       <div className="marquee-section">
//         {/* Row 1 */}
//         <div className="flex whitespace-nowrap animate-marquee">
//           {[...testimonials.row1, ...testimonials.row1].map((item, index) => (
//             <TestimonialCard key={index} item={item} />
//           ))}
//         </div>

//         {/* Row 2 - Hidden on iPhone */}
//         <div className="flex whitespace-nowrap animate-marquee-reverse desktop-only-row">
//           {[...testimonials.row2, ...testimonials.row2].map((item, index) => (
//             <TestimonialCard key={index} item={item} />
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         .main-container {
//           background: #0F0F0F;
//           padding: 80px 0;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           width: 100%;
//           overflow: hidden;
//         }
//         .header-content {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           text-align: center;
//           padding: 0 20px;
//         }
//         .testimonial-badge {
//           display: flex;
//           padding: 12px 20px;
//           justify-content: center;
//           align-items: center;
//           border-radius: 24px;
//           border: 1px solid #2E2E2E;
//           background: rgba(46, 46, 46, 0.1);
//           backdrop-filter: blur(20px);
//           margin-bottom: 20px;
//         }
//         .badge-text {
//           color: #9DFF3A;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 14px;
//         }
//         .main-title {
//           color: #E5E5E5;
//           font-family: 'Alexandria', sans-serif;
//           font-size: 48px;
//           font-weight: 400;
//           line-height: 100%;
//           text-transform: capitalize;
//           margin-bottom: 20px;
//         }
//         .sub-description {
//           color: #999;
//           font-family: 'Inter', sans-serif;
//           font-size: 18px;
//           line-height: 140%;
//           max-width: 644px;
//           margin-bottom: 72px;
//         }
//         .marquee-section {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//           width: 100%;
//         }

//         @media (max-width: 1024px) {
//           .sub-description { width: 90%; }
//         }

//         @media (max-width: 768px) {
//           .main-container { padding: 40px 20px; }
//           .testimonial-badge { margin-bottom: 16px; }
//           .main-title {
//             font-size: 28px;
//             margin-bottom: 16px;
//             white-space: nowrap;
//             width: 100%;
//           }
//           .sub-description { font-size: 16px; margin-bottom: 32px; width: 100%; }
//         }

//         @media (max-width: 500px), (max-height: 500px) and (max-width: 950px) {
//           .desktop-only-row { display: none !important; }
//           .marquee-section { gap: 0px; }
//         }

//         @keyframes marquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }
//         @keyframes marquee-reverse {
//           0% { transform: translateX(-50%); }
//           100% { transform: translateX(0); }
//         }
//         .animate-marquee {
//           display: flex;
//           width: fit-content;
//           animation: marquee 40s linear infinite;
//         }
//         .animate-marquee-reverse {
//           display: flex;
//           width: fit-content;
//           animation: marquee-reverse 40s linear infinite;
//         }
//       `}</style>
//     </section>
//   );
// };

// const TestimonialCard = ({ item }: { item: TestimonialItem }) => (
//   <div className="box-card">
//     <p className="testimonial-text">{item.text}</p>
//     <div className="profile-row">
//       <div className="avatar-img">
//         <Image src={item.avatar} alt={item.name} fill className="object-cover" />
//       </div>
//       <div className="name-col">
//         <span className="user-name">{item.name}</span>
//         <span className="user-role">{item.role}</span>
//       </div>
//     </div>

//     <style jsx>{`
//       .box-card {
//         display: flex;
//         width: 373px;
//         padding: 32px;
//         flex-direction: column;
//         align-items: flex-start;
//         gap: 32px;
//         border-radius: 16px;
//         border: 1px solid #4D4D4D;
//         background: #000;
//         backdrop-filter: blur(4.59px);
//         margin-right: 20px;
//         flex-shrink: 0;
//       }
//       .testimonial-text {
//         align-self: stretch;
//         color: #EDEDF2;
//         font-family: 'Alexandria', sans-serif;
//         font-size: 16px;
//         white-space: normal;
//       }
//       .profile-row { display: flex; align-items: center; gap: 12px; }
//       .avatar-img {
//         width: 40px;
//         height: 40px;
//         border-radius: 48px;
//         overflow: hidden;
//         position: relative;
//         background: #D0CFDE;
//       }
//       .name-col { display: flex; flex-direction: column; }
//       .user-name {
//         font-family: 'Alexandria', sans-serif;
//         font-size: 14px;
//         background: linear-gradient(0deg, #FFF 0%, #FFF 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//       }
//       .user-role { color: #4D4D4D; font-family: 'Alexandria', sans-serif; font-size: 12px; }

//       @media (max-width: 768px) {
//         .box-card { width: 343px; padding: 32px; gap: 24px; margin-right: 16px; }
//         .avatar-img { width: 48px; height: 48px; }
//       }
//     `}</style>
//   </div>
// );

// export default Testimonial;



"use client";

import Image from 'next/image';
import siteData from '../data/siteData.json';

interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

const Testimonial = () => {
  const { testimonials } = siteData;

  return (
    <section className="main-container">
      <div className="header-content">
        {/* Testimonial Badge */}
        <div className="testimonial-badge">
          <span className="badge-text">{testimonials.badge}</span>
        </div>

        {/* Title */}
        <h2 className="main-title">{testimonials.title}</h2>

        {/* Subtitle */}
        <p className="sub-description">
          {testimonials.subtitle}
        </p>
      </div>

      {/* Marquee Section */}
      <div className="marquee-section">
        {/* Row 1 */}
        <div className="flex whitespace-nowrap animate-marquee">
          {[...testimonials.row1, ...testimonials.row1].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>

        {/* Row 2 - Hidden on iPhone */}
        <div className="flex whitespace-nowrap animate-marquee-reverse desktop-only-row">
          {[...testimonials.row2, ...testimonials.row2].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>
      </div>

      <style jsx>{`
        /* --- Desktop (1101px and above) --- */
        .main-container {
          background: #0F0F0F;
          padding: 80px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          overflow: hidden;
        }
        .header-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 20px;
        }
        .testimonial-badge {
          display: flex;
          padding: 12px 20px;
          justify-content: center;
          align-items: center;
          border-radius: 24px;
          border: 1px solid #2E2E2E;
          background: rgba(46, 46, 46, 0.1);
          backdrop-filter: blur(20px);
          margin-bottom: 20px;
        }
        .badge-text {
          color: #9DFF3A;
          font-family: 'Alexandria', sans-serif;
          font-size: 14px;
        }
        .main-title {
          color: #E5E5E5;
          font-family: 'Alexandria', sans-serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 100%;
          text-transform: capitalize;
          margin-bottom: 20px;
        }
        .sub-description {
          color: #999;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          line-height: 140%;
          max-width: 644px;
          margin-bottom: 72px;
        }
        .marquee-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
        }

        /* --- IPAD SPECIFIC (769px to 1100px) --- */
        @media (min-width: 769px) and (max-width: 1100px) {
          .main-container {
            padding: 50px 0 !important; /* Padding reduced from 80 to 50 */
          }
          .testimonial-badge {
            margin-bottom: 16px !important;
          }
          .main-title {
            font-size: 38px !important; /* Font size reduced for iPad */
            margin-bottom: 16px !important;
          }
          .sub-description {
            font-size: 17px !important;
            margin-bottom: 40px !important; /* Gap reduced from 72 to 40 */
            max-width: 90% !important;
          }
          .marquee-section {
            gap: 16px !important; /* Gap between marquee rows reduced */
          }
        }

        /* --- iPhone / Mobile (768px and below) --- */
        @media (max-width: 768px) {
          .main-container { padding: 40px 20px; }
          .testimonial-badge { margin-bottom: 16px; }
          .main-title {
            font-size: 28px;
            margin-bottom: 16px;
            white-space: nowrap;
            width: 100%;
          }
          .sub-description { font-size: 16px; margin-bottom: 32px; width: 100%; }
        }

        @media (max-width: 500px), (max-height: 500px) and (max-width: 950px) {
          .desktop-only-row { display: none !important; }
          .marquee-section { gap: 0px; }
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 40s linear infinite;
        }
        .animate-marquee-reverse {
          display: flex;
          width: fit-content;
          animation: marquee-reverse 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

const TestimonialCard = ({ item }: { item: TestimonialItem }) => (
  <div className="box-card">
    <p className="testimonial-text">{item.text}</p>
    <div className="profile-row">
      <div className="avatar-img">
        <Image src={item.avatar} alt={item.name} fill className="object-cover" />
      </div>
      <div className="name-col">
        <span className="user-name">{item.name}</span>
        <span className="user-role">{item.role}</span>
      </div>
    </div>

    <style jsx>{`
      /* --- Desktop --- */
      .box-card {
        display: flex;
        width: 373px;
        padding: 32px;
        flex-direction: column;
        align-items: flex-start;
        gap: 32px;
        border-radius: 16px;
        border: 1px solid #4D4D4D;
        background: #000;
        backdrop-filter: blur(4.59px);
        margin-right: 20px;
        flex-shrink: 0;
      }
      .testimonial-text {
        align-self: stretch;
        color: #EDEDF2;
        font-family: 'Alexandria', sans-serif;
        font-size: 16px;
        white-space: normal;
      }
      .profile-row { display: flex; align-items: center; gap: 12px; }
      .avatar-img {
        width: 40px;
        height: 40px;
        border-radius: 48px;
        overflow: hidden;
        position: relative;
        background: #D0CFDE;
      }
      .name-col { display: flex; flex-direction: column; }
      .user-name {
        font-family: 'Alexandria', sans-serif;
        font-size: 14px;
        background: linear-gradient(0deg, #FFF 0%, #FFF 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .user-role { color: #4D4D4D; font-family: 'Alexandria', sans-serif; font-size: 12px; }

      /* --- IPAD CARD ADJUSTMENTS --- */
      @media (min-width: 769px) and (max-width: 1100px) {
        .box-card {
          width: 340px !important; /* Width slightly reduced */
          padding: 24px !important; /* Padding reduced from 32 to 24 */
          gap: 20px !important; /* Gap reduced from 32 to 20 */
          margin-right: 16px !important;
        }
      }

      @media (max-width: 768px) {
        .box-card { width: 343px; padding: 32px; gap: 24px; margin-right: 16px; }
        .avatar-img { width: 48px; height: 48px; }
      }
    `}</style>
  </div>
);

export default Testimonial;