import { useEffect, useState } from "react";
import Header from "@/components/Header";
import SearchSection from "@/components/SearchSection";
import ThumbnailGrid from "@/components/ThumbnailGrid";
import Footer from "@/components/Footer";

const Index = () => {
  // Link variables - all set to "#" for now as requested
  const linkVariables = {
    link1: "#",
    link2: "#",
    link3: "#",
    link4: "#",
    link5: "#",
    link6: "#",
    link7: "#",
    link8: "#",
    link9: "#",
    link10: "#",
    link11: "#",
  };

  return (
    <div className="min-h-screen bg-background">
      <Header linkVariables={linkVariables} />
      <SearchSection linkVariables={linkVariables} />
      <ThumbnailGrid linkVariables={linkVariables} />
      <Footer linkVariables={linkVariables} />
    </div>
  );
};

export default Index;
