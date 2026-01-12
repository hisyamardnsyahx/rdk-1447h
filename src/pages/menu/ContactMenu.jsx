import React, { useState } from "react";
import { Phone, TrendingUp } from "lucide-react";
import { Button } from "../../components/ui/Button";

const ContactSection = () => {
  const [copiedPhone, setCopiedPhone] = useState(null);

  const copyPhone = async (phone) => {
    if (!phone) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(phone);
      } else {
        const el = document.createElement("textarea");
        el.value = phone;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopiedPhone(phone);
      setTimeout(() => setCopiedPhone(null), 3000);
    } catch (e) {
      console.error("Failed to copy", e);
    }
  };

  return (
    <div className="container mx-auto px-4 max-w-4xl mb-24">
      <div className="text-center mb-10 space-y-4">
        <div className="flex items-center justify-center gap-3 opacity-60">
          <div className="h-[1px] w-12 bg-rdk-gold"></div>
          <TrendingUp className="w-4 h-4 text-rdk-gold" />
          <div className="h-[1px] w-12 bg-rdk-gold"></div>
        </div>

        <div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-rdk-gold mb-3">
            Donasi Terkumpul
          </h2>
          <p className="font-montserrat text-gray-500 font-medium">
            Terima kasih atas dukungan dan kebaikan Anda
          </p>
        </div>
      </div>

      <div className="bg-[#FFF7ED] border-2 border-[#FEE685] rounded-3xl overflow-hidden shadow-xl text-center p-8 md:p-12 relative">
        <div className="relative z-10 mb-10 space-y-2">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-rdk-maroon">
            Butuh Bantuan?
          </h2>
          <p className="font-montserrat text-gray-500 text-sm md:text-base">
            Hubungi kami untuk informasi lebih lanjut tentang donasi
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative z-10 max-w-3xl mx-auto">
          <Button
            variant="outline"
            onClick={() => copyPhone("0812-9990-870")}
            className="w-full h-auto p-5 bg-white border border-rdk-gold/30 rounded-2xl shadow-sm hover:shadow-md hover:bg-white hover:border-rdk-gold transition-all flex flex-col items-start gap-4 group"
          >
            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6 fill-current" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-montserrat">
                  Contact Person
                </p>
                <p className="text-lg font-bold text-gray-800 font-montserrat">
                  Haryanto
                </p>
              </div>
            </div>
            <div className="w-full bg-[#FFF5E6] rounded-lg py-3 px-4 mt-1">
              <p className="text-center font-bold text-rdk-maroon font-montserrat text-lg tracking-wide">
                {copiedPhone === "0812-9990-870"
                  ? "Nomor Tersalin!"
                  : "0812-9990-870"}
              </p>
            </div>
          </Button>

          <Button
            variant="outline"
            onClick={() => copyPhone("0821-8309-3289")}
            className="w-full h-auto p-5 bg-white border border-rdk-gold/30 rounded-2xl shadow-sm hover:shadow-md hover:bg-white hover:border-rdk-gold transition-all flex flex-col items-start gap-4 group"
          >
            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 text-white shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6 fill-current" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold font-montserrat">
                  Contact Person
                </p>
                <p className="text-lg font-bold text-gray-800 font-montserrat">
                  Lintang
                </p>
              </div>
            </div>
            <div className="w-full bg-[#FFF5E6] rounded-lg py-3 px-4 mt-1">
              <p className="text-center font-bold text-rdk-maroon font-montserrat text-lg tracking-wide">
                {copiedPhone === "0821-8309-3289"
                  ? "Nomor Tersalin!"
                  : "0821-8309-3289"}
              </p>
            </div>
          </Button>
        </div>

        <span className="sr-only" aria-live="polite">
          {copiedPhone ? `Nomor ${copiedPhone} tersalin` : ""}
        </span>
      </div>
    </div>
  );
};

export default ContactSection;
