import React, { useState } from "react";
import { RAMADHAN_DATA } from "../../data/ramadhanData";
import HeroMenu from "./HeroMenu";
import InfoMenu from "./InfoMenu";
import TutorMenu from "./TutorMenu";
import NoticeMenu from "./NoticeMenu";
import FAQMenu from "./FAQMenu";
import ContactMenu from "./ContactMenu";

const SahurTakjilPage = () => {
  const [activeMode, setActiveMode] = useState("sahur");
  const currentData = RAMADHAN_DATA[activeMode];

  return (
    <div className="min-h-screen font-montserrat">
      <img
        src="/banner.png"
        alt="Decoration"
        className="absolute -top-72 hidden md:block left-0 w-full h-auto translate-y-[2px] object-cover pointer-events-none nyoba-bayangan"
      />
      <img
        src="/banner1.png"
        alt="Decoration"
        className="absolute -top-2 md:hidden left-0 w-full h-[80vh] -translate-y-20 object-fill pointer-events-none nyoba-bayangan"
      />
      <HeroMenu activeMode={activeMode} onToggle={setActiveMode} />
      <InfoMenu data={currentData} dateBadge={currentData.dateBadge} />
      <TutorMenu mode={activeMode} />
      <NoticeMenu />
      <FAQMenu />
      <ContactMenu />
    </div>
  );
};

export default SahurTakjilPage;
