import { Tabs, TabsList, TabsTrigger } from "../../components/ui/Tabs";

const HeroSection = ({ activeMode, onToggle }) => (
  <div className="relative w-full flex items-center justify-center pt-24 pb-48 px-4 text-center h-[90vh] md:h-auto">
    <div className="relative z-10 max-w-6xl mx-auto space-y-4 -translate-y-[20%] md:-translate-y-[0%]">
      <h1 className="font-playfair text-5xl md:text-7xl font-black tracking-wide text-rdk-gold">
        Informasi Sahur dan Takjil
      </h1>
      <p className="font-montserrat text-white md:text-2xl text-lg max-w-4xl mx-auto leading-relaxed">
        Informasi lengkap lokasi dan waktu pembagian takjil & sahur Ramadhan di
        Kampus 1447H Universitas Gadjah Mada
      </p>

      <div className="pt-8">
        <Tabs
          value={activeMode}
          onValueChange={onToggle}
          className="w-auto inline-block"
        >
          <TabsList>
            <TabsTrigger value="takjil">Takjil</TabsTrigger>
            <TabsTrigger value="sahur">Sahur</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  </div>
);

export default HeroSection;
