import React from "react";
import BottomNav from "../components/BottomNav";

export default function MobileLayout({ children }){
  return (
    <div className="px-4 pb-24">
      {children}
      <BottomNav />
    </div>
  );
}
