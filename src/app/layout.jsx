// import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/Componants/layouts/Navbar";
import Footer from "@/Componants/layouts/Footer";
import NextAuthProvider from "@/provider/NextAuthProvider";
// import NextAuthProvider from "@/provider/NextAuthProvider";
// import localFont from 'next/font/local'

// const poppins=Poppins({
//   weight:["100","200","400","500","600","700","800"]
// })
// export const myFont = localFont({
//   src: '../fonts/mayaboti-normal.ttf',
// })
export const metadata = {
  metadataBase: new URL("https://herokids.vercel.app"),

  title: {
    default: "Hero Kidz | Safe & Educational Toys for Kids",
    template: "%s | Hero Kidz",
  },

  description:
    "Hero Kidz is a kids toy website offering safe, educational, and fun toys that inspire creativity, imagination, and joyful learning for children.",

  keywords: [
    "kids toys",
    "educational toys",
    "learning toys",
    "baby toys",
    "children toy store",
    "Hero Kidz",
    "kids toy website",
  ],

  authors: [{ name: "Hero Kidz Team", url: "https://herokids.vercel.app" }],
  creator: "Hero Kidz",
  publisher: "Hero Kidz",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://herokids.vercel.app",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://herokids.vercel.app",
    siteName: "Hero Kidz",
    title: "Hero Kidz | Safe & Educational Toys for Kids",
    description:
      "Discover safe, fun, and educational toys for kids at Hero Kidz. Turning everyday play into heroic adventures.",
    images: [
      {
        url: "https://i.ibb.co.com/YBfnK9BX/Screenshot-2025-12-22-211624.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Homepage Preview",
      },
      {
        url: "https://i.ibb.co.com/HfkhK62b/Screenshot-2025-12-22-211646.png",
        width: 1200,
        height: 630,
        alt: "Hero Kidz Product Page Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Hero Kidz | Safe & Educational Toys for Kids",
    description:
      "Shop safe, fun, and educational toys for kids. Hero Kidz makes playtime meaningful.",
    images: [
      "https://i.ibb.co.com/YBfnK9BX/Screenshot-2025-12-22-211624.png",
    ],
    creator: "@herokidz",
  },

  icons: {
    icon: "https://i.ibb.co.com/spTHD1mQ/image.png",
    apple: "https://i.ibb.co.com/spTHD1mQ/image.png",
    shortcut: "https://i.ibb.co.com/spTHD1mQ/image.png",
  },

  category: "Kids & Toys",
};


export default function RootLayout({ children }) {
  return (

 <NextAuthProvider>
       <html lang="en">
      <body
        className={` antialiased`}
      >
        <header className="py-2 md:w-11/12 mx-auto">
          <Navbar></Navbar>
        </header>
        <main className="py-2 md:w-11/12 mx-auto min-h-[calc(100vh-302px)]">
  {children}
        </main>
      <footer className="py-2 md:w-11/12 mx-auto">
        <Footer></Footer>
      </footer>
      </body>
    </html>
 </NextAuthProvider>

  );
}
