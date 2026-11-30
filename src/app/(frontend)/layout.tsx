import React from "react";
import "./styles.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export const metadata = {
  description: "Filmklubben Rulletekst",
  title: "Filmen er slutt. Samtalen begynner",
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="no">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
};
