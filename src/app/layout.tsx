import "./globals.css";
import Header from "./components/Header";
import { Lato } from "next/font/google";
import Footer from "./components/Footer";
import BackToTop from "./components/backTotop"

const lato = Lato({
  subsets: ["latin"],
  weight: ["400"], 
});
export const metadata = {
  title: "CREATIK AI",
  description: "AI-driven business solutions platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Header />
        <BackToTop/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
