import React from "react";
import "./styles.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Onest } from "next/font/google"

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
})

export const metadata = {
  description: "Filmklubben Rulletekst",
  title: "Filmen er slutt. Samtalen begynner",
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="no" className={onest.variable}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
};
