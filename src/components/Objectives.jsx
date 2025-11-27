import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaCrosshairs,
  FaSkull,
  FaMedkit,
  FaBomb,
  FaHeartbeat,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const objectives = [
  { title: "Buscar munición", icon: <FaBoxOpen /> },
  { title: "Busca un arma", icon: <FaCrosshairs /> },
  { title: "Elimina a los zombies", icon: <FaSkull /> },
  { title: "Busca un botiquín", icon: <FaMedkit /> },
  { title: "Busca munición", icon: <FaBoxOpen /> },
  { title: "Busca granadas", icon: <FaBomb /> },
  { title: "Sobrevivir", icon: <FaHeartbeat /> },
];

const Objectives = () => {
  const sectionRef = useRef(null);
  const cardMotion = {
    rest: { scale: 1, y: 0, transition: { duration: 0.3 } },
    hover: { scale: 1.02, y: -4, transition: { duration: 0.3 } },
  };

  useGSAP(
    () => {
      gsap.from(".obj-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".obj-heading",
          start: "top 85%",
        },
      });

      gsap.from(".obj-card", {
        opacity: 0,
        x: -40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".obj-list",
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="objetivos"
      ref={sectionRef}
      className="bg-gradient-to-b from-black via-[#0b0b14] to-black px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="obj-heading mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
              objetivos
            </p>
            <h2 className="special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
              guia de mision
            </h2>
            <p className="mt-2 max-w-2xl text-blue-100/70 text-lg sm:text-lg">
              Completa cada paso siguiendo la flecha. Recoge recursos y mantén
              distancia con las oleadas para llegar al amanecer.
            </p>
          </div>
          <div className="text-xs uppercase text-blue-100/70">Offline: objetivos precargados</div>
        </div>

        <div className="obj-list grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {objectives.map((obj, idx) => (
            <motion.article
              key={obj.title}
              variants={cardMotion}
              initial="rest"
              whileHover="hover"
              className="obj-card relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-sm shadow-xl"
            >
              <div className="flex items-center justify-between text-[11px] uppercase text-blue-100/70">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Objetivo {idx + 1}
                </span>
                <span className="text-blue-100/60">Ruta activa</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-lg text-blue-50">
                  {obj.icon}
                </div>
                <p className="text-base text-blue-100/85">{obj.title}</p>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-30 transition duration-300 group-hover:opacity-50" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Objectives;
