// import { Alexandria } from "next/font/google";
// import "./globals.css";

// const alexandria = Alexandria({
//   subsets: ["latin"],
//   weight: ["400", "500"],
// });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={alexandria.className}>{children}</body>
//     </html>
//   );
// }


import { Alexandria, Inter } from "next/font/google"; // 1. Inter-ஐயும் இம்போர்ட் செய்யவும்
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-alexandria", // tailwind.config-ல் உள்ள அதே பெயர்
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter", 
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${alexandria.variable} ${inter.variable}`}>
      <body className={alexandria.className}>
        {children}
      </body>
    </html>
  );
}