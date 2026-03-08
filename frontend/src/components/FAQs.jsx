import { useState } from "react";
import { Accordion, AccordionPanel, AccordionTitle } from "flowbite-react";
import { faqs } from "../data/faqs";
import { motion, AnimatePresence } from "framer-motion";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    // Toggle a single open item at a time.
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      <h1 className="text-[#0D1E56] text-2xl sm:text-3xl md:text-4xl text-center pt-7">
        Frequently Asked Questions (FAQs)
      </h1>

      <div className="py-10">
        <Accordion collapseAll className="w-[80vw] mx-auto border-none">
          {faqs.map((faq, index) => (
            <AccordionPanel key={index}>
              <AccordionTitle
                onClick={() => toggle(index)}
                className="flex items-center border-b cursor-pointer border-[#0D1E56] justify-between w-full p-6 font-medium rtl:text-right
              text-[#0D1E56]"
              >
                <span className="w-full wrap-break-word text-left">
                  {faq.question}
                </span>
              </AccordionTitle>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 bg-[#13D37E] text-white w-full wrap-break-word">
                      <p className="w-full leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </AccordionPanel>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default FAQs;
