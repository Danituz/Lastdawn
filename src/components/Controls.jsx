import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const Controls = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".ctrl-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ctrl-heading",
          start: "top 85%",
        },
      });

    },
    { scope: sectionRef }
  );

  return (
    <section
      id="controles"
      ref={sectionRef}
      className="bg-gradient-to-b from-black via-[#0b0b14] to-black px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="ctrl-heading mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
              guía de control
            </p>
            <h2 className="special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
              listo para teclado + mouse
            </h2>
            <p className="mt-2 text-blue-100/70 text-lg sm:text-lg">
              Controles simples para vista cenital: mueve, apunta, interactúa y
              marca objetivos en segundos.
            </p>
          </div>
          <div className="text-xs uppercase text-blue-100/70">Offline friendly</div>
      </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl"
        >
          <img
            src="/img/MANUAL%20DE%20CONTROLES.png"
            alt="Manual de controles"
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Controls;
