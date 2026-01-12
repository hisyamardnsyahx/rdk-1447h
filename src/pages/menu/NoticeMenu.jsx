import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "../../components/ui/Alert";

const DosAndDonts = () => (
  <div>
    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 max-w-5xl">
      <Alert
        variant="success"
        className="bg-green-50/50 border-2 border-green-600 shadow-xl"
      >
        <CheckCircle2 className="h-5 w-5 text-green-600 mt-4" />
        <AlertTitle className="text-green-800 text-lg font-bold m-4 ml-2">
          Yang Harus Dilakukan
        </AlertTitle>
        <AlertDescription className="space-y-3 text-gray-800 text-lg font-montserrat ml-2 mb-4">
          {[
            "Datang tepat waktu sesuai jadwal",
            "Bawa wadah sendiri (jika diminta panitia)",
            "Antre dengan tertib",
            "Hormati petugas dan sesama mahasiswa",
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </AlertDescription>
      </Alert>

      <Alert
        variant="destructive"
        className="bg-red-50/50 border-2 border-red-600 shadow-xl"
      >
        <XCircle className="h-5 w-5 text-red-600 mt-4" />
        <AlertTitle className="text-red-800 text-lg font-bold m-4 ml-2">
          Yang Tidak Boleh Dilakukan
        </AlertTitle>
        <AlertDescription className="space-y-3 text-gray-800 text-lg font-montserrat ml-2 mb-4">
          {[
            "Mengambil lebih dari 1 paket",
            "Titip mengambil untuk orang lain",
            "Menyerobot antrean",
            "Membuang sampah sembarangan",
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </AlertDescription>
      </Alert>
    </div>
  </div>
);

export default DosAndDonts;
