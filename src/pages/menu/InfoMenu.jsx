import { MapPin, Clock, Utensils } from "lucide-react";
import { Card, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";

const InfoCards = ({ data, dateBadge }) => (
  <div className="container mx-auto px-4 -mt-24 relative z-20 grid md:grid-cols-2 gap-6 max-w-6xl mb-20">
    <div className="col-span-full text-center mb-2 relative z-20 px-4 md:mt-20 -mt-4">
      <h2 className="font-playfair text-3xl md:text-5xl font-bold text-rdk-maroon mb-3">
        {data.title}
      </h2>
      <p className="text-gray-500 font-medium max-w-lg mx-auto">
        {data.subTitle}
      </p>
    </div>
        {dateBadge && (
      <div className="col-span-full flex justify-center mb-6">
        <Badge
          variant="default"
          className="px-4 py-1 text-sm md:text-base shadow-md border-2 border-rdk-gold/50 bg-rdk-maroon"
        >
          <Clock className="w-4 h-4 mr-2 text-rdk-gold" />
          <span className="text-rdk-cream">{dateBadge}</span>
        </Badge>
      </div>
    )}
    <div className="col-span-full grid md:grid-cols-2 gap-6 border-2 border-rdk-maroon p-4 md:p-6 rounded-3xl shadow-xl">
      <Card className="h-full border-2 border-rdk-maroon shadow-lg">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-rdk-maroon mb-3">
              Lokasi Pengambilan
            </h2>
            <div className="w-full h-64 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
              <iframe
                src={data.location.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-playfair font-bold text-xl text-rdk-maroon leading-tight">
              {data.location.title}
            </h3>

            <div className="space-y-3 text-sm font-medium text-gray-700 font-montserrat">
              <div className="flex items-start gap-3">
                <MapPin className="text-rdk-maroon w-5 h-5 shrink-0" />
                <span>{data.location.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-rdk-maroon w-5 h-5 shrink-0" />
                <span>{data.location.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <Utensils className="text-rdk-maroon w-5 h-5 shrink-0" />
                <span>{data.location.quota}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="h-full overflow-hidden border-2 border-rdk-maroon shadow-lg flex flex-col">
        <div className="h-56 w-full bg-gray-200 relative shrink-0">
          <img
            src="/hero-img.png"
            alt="Menu Hari Ini"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <Badge variant="destructive" className="text-sm px-3 py-1 shadow-md">
              {data.timeBadge}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6 md:p-8 space-y-6 flex-1 bg-white">
          <div className="flex items-start gap-4">
            <div className="bg-rdk-maroon rounded-full p-2 shrink-0">
              <Clock className="text-white w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-rdk-gold uppercase font-bold tracking-wider mb-1">
                Waktu {data.mode === "sahur" ? "Imsak" : "Buka"}
              </p>
              <h2 className="font-playfair text-3xl font-bold text-rdk-maroon leading-none">
                {data.menuTitle}
              </h2>
            </div>
          </div>

          <ul className="space-y-4 pl-2 pt-2">
            {data.menuItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-4 text-gray-700 font-medium font-montserrat"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-lg">{item.name}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  </div>
);

export default InfoCards;
