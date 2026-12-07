import React from "react";
import "./styles.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Onest, Nabla, Bungee } from "next/font/google";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const nabla = Nabla({
  subsets: ["latin"],
  variable: "--font-nabla",
  display: "swap",
});

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bungee",
  display: "swap",
});

export const metadata = {
  description: "Filmklubben Rulletekst",
  title: "Filmen er slutt. Samtalen begynner",
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html
      lang="no"
      className={`${onest.variable} ${nabla.variable} ${bungee.variable}`}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
