import React from 'react';
import AgendaCard from './AgendaCard';

// Local assets
import imgIcon from '../../assets/figma/icon-kajian.svg';
import speaker1 from '../../assets/figma/speaker-1.png';
import speaker2 from '../../assets/figma/speaker-2.png';
import speaker3 from '../../assets/figma/speaker-3.png';

// Data items from Figma
const agendaItems = [
  {
    id: 1,
    day: "Hari Pertama",
    title: "Kita Ini Adalah Bangsa Yang Besar",
    time: "18:00 WIB",
    speaker: "Ustadz Ahmad Fadhil",
    location: "Masjid Kampus",
    category: "Samudra",
    image: speaker1
  },
  {
    id: 2,
    day: "Hari Pertama",
    title: "Kasih Sayang dan Kepedulian dalam Islam",
    time: "20:00 WIB",
    speaker: "Ustadz Budi Santoso",
    location: "Aula Gedung Pusat UGM",
    category: "Kajian",
    image: speaker2
  },
  {
    id: 3,
    day: "Hari Kedua",
    title: "Perjalanan Spiritual Menuju Ridho Allah",
    time: "19:00 WIB",
    speaker: "Ustadz Fahmi Abdullah",
    location: "Masjid Kampus",
    category: "RPL",
    image: speaker3
  }
];

const AgendaKajian = () => {
  return (
    <div className="relative w-full max-w-[1216px] mx-auto mt-16 px-4 md:px-0" data-name="Container" data-node-id="734:7387">
      {/* Header Section */}
      <div className="flex gap-[12px] h-[20px] items-center justify-center w-full mb-4" data-name="Container" data-node-id="734:7388">
        <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[64px]" data-name="Container" data-node-id="734:7389" />
        <div className="relative shrink-0 size-[20px]" data-name="Icon" data-node-id="734:7390">
          <img alt="" className="block max-w-none size-full" src={imgIcon} />
        </div>
        <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[64px]" data-name="Container" data-node-id="734:7395" />
      </div>

      <div className="w-full flex flex-col items-center mb-4">
        <div className="relative flex flex-col items-center" data-name="Heading 2" data-node-id="734:7398">
          <h2 className="font-serif leading-[1.2] not-italic text-[#8b0010] text-[40px] md:text-[60px] text-center" data-node-id="734:7399">
            Agenda Kajian
          </h2>
          <div className="bg-gradient-to-b from-[#b7000e] h-[4px] rounded-full to-[#b7000e] w-[128px] mt-1" data-name="Container" data-node-id="734:7400" />
        </div>
      </div>

      <div className="w-full flex justify-center mb-12" data-name="Paragraph" data-node-id="734:7396">
        <p className="font-sans leading-[28px] not-italic text-[#4a5565] text-[18px] text-center" data-node-id="734:7397">
          Kajian dan ceramah selama Ramadhan 1447H
        </p>
      </div>

      {/* Cards Grid */}
      <div className="flex flex-col gap-6" data-name="Container" data-node-id="734:7401">
        {agendaItems.map((item, index) => (
          <AgendaCard
            key={item.id}
            {...item}
            isEven={index % 2 !== 0}
          />
        ))}
      </div>
    </div>
  );
};

export default AgendaKajian;
