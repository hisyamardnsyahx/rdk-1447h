import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../../components/ui/Accordion";
import { FAQ_ITEMS } from "../../data/ramadhanData";

const FAQSection = () => (
  <div className="max-w-3xl mx-auto px-4 py-20 z-10">
    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-center text-rdk-maroon mb-4">
      Pertanyaan yang Sering Diajukan
    </h2>
    <p className="text-center text-gray-600 mb-10 font-bold font-montserrat">
      Temukan jawaban atas pertanyaan umum seputar pembagian takjil dan sahur
    </p>

    <Accordion type="single" collapsible className="w-full space-y-4">
      {FAQ_ITEMS.map((item, idx) => (
        <AccordionItem
          key={idx}
          value={`item-${idx}`}
          className="bg-white border rounded-2xl px-2 shadow-xl"
        >
          <AccordionTrigger className="text-base md:text-lg font-medium text-gray-800 font-montserrat px-4 hover:no-underline hover:text-rdk-maroon">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-gray-600 text-base font-medium leading-relaxed px-4 font-montserrat">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
);

export default FAQSection;
