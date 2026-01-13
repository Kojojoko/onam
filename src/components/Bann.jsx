import React from "react";
import wid2 from "../assets/arrival/wid2.jpg";
import OverlayFooter from "./OverlayFooter";

const Bann = () => {
  return (
    <div className="relative w-full h-[700px] ">
      {/* Banner Image */}
      <img
        src={wid2}
        alt="banner"
        className="w-full h-full object-cover opacity-50"
      />

      {/* Overlay Footer */}
      <OverlayFooter />
    </div>
  );
};

export default Bann;
