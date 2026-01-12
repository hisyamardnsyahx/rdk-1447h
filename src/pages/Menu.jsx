import React from "react";
import WaveBg from "../assets/images/infinity-rdk.png";
import { Button } from "../components/ui/Button";
import SahurTakjilPage from "./menu/MainMenu";

const Menu = () => {
  return (
    <>
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${WaveBg})`,
          backgroundSize: "1000px auto",
          backgroundRepeat: "repeat",
          backgroundPosition: "top center",
          filter: "contrast(150%) brightness(90%) grayscale(100%)",
          mixBlendMode: "multiply",
        }}
      ></div>
      <div className="relative z-10">
        <SahurTakjilPage />
      </div>{" "}
    </>
  );
};

export default Menu;
