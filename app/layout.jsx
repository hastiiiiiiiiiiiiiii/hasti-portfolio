import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Hasti Hariri — Designer & Developer",
  description:
    "Portfolio of Hasti Hariri — UI/UX Designer and Front-End Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className="bg-[#080808] text-[#F1EEE8] antialiased">

        <Header />

        <main>{children}
            <Footer />
        </main>
      </body>
    </html>
  );
}