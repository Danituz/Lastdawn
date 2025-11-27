import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const weapons = [
  {
    name: "Escopeta Striker",
    damage: 80,
    role: "Corto alcance",
    desc: "Devastadora en pasillos y puntos de estrangulamiento. Úsala en oleadas tempranas.",
    image: "/img/striker.png",
    stats: ["Cargador 12", "Retroceso alto", "Área amplia"],
    gradient: "from-violet-500/30 via-fuchsia-500/10 to-transparent",
  },
  {
    name: "Rifle M4A1",
    damage: 75,
    role: "Medio alcance",
    desc: "Equilibrio entre precisión y cadencia. Ideal para sostener objetivos intermedios.",
    image: "/img/Rifle_M4A1.png",
    stats: ["Cadencia media", "Estable", "Alcance medio"],
    gradient: "from-cyan-400/30 via-blue-500/15 to-transparent",
  },
  {
    name: "Pistola Glock 17",
    damage: 57,
    role: "Respaldo",
    desc: "Pistola confiable con daño consistente. Gran opción cuando quedas sin munición primaria.",
    image: "/img/pistola.png",
    stats: ["Semiautomática", "Ligera", "Recarga rápida"],
    gradient: "from-emerald-400/25 via-teal-500/10 to-transparent",
  },
  {
    name: "Granada",
    damage: 100,
    role: "Área",
    desc: "Explosivo para limpiar grupos o hacer espacio en oleadas altas. Prioriza zombis pesados.",
    image: "/img/granada.png",
    stats: ["Radio 6m", "Alto empuje", "Cool-down corto"],
    gradient: "from-amber-400/30 via-orange-500/15 to-transparent",
  },
];

const cardMotion = {
  rest: { y: 0, scale: 1, transition: { duration: 0.3 } },
  hover: { y: -8, scale: 1.02, transition: { duration: 0.35 } },
};

const Features = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".weapon-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".weapon-heading", start: "top 85%" },
      });

      gsap.from(".weapon-card", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".weapon-grid", start: "top 80%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="armas"
      ref={sectionRef}
      className="relative bg-black px-6 py-24 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="weapon-heading flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
              arsenal
            </p>
            <h2 className="special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
              armas principales
            </h2>
            <p className="mt-2 max-w-2xl text-blue-100/70 text-lg sm:text-lg">
              Armas listas para el loop: daño, rol y características clave para
              cada oleada de Zombies Last Dawn.
            </p>
          </div>
          <div className="text-xs uppercase text-blue-100/70">
            Datos disponibles offline
          </div>
        </div>

        <div className="weapon-grid mt-10 grid gap-6 md:grid-cols-2">
          {weapons.map((weapon, idx) => (
            <motion.article
              key={weapon.name}
              variants={cardMotion}
              initial="rest"
              whileHover="hover"
              className="weapon-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-[1px] shadow-2xl"
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <img
                  src={weapon.image}
                  alt={weapon.name}
                  className="h-full w-full object-cover object-center opacity-90 transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${weapon.gradient} opacity-50 transition duration-500 group-hover:opacity-80`}
                />
              </div>

              <div className="relative z-10 flex h-full flex-col gap-4 rounded-2xl bg-black/40 p-6">
                <div className="flex items-center justify-between text-[11px] uppercase text-blue-100/70">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    {weapon.role}
                  </span>
                  <div className="relative flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <span>Daño</span>
                    <div className="relative h-2 w-20 overflow-hidden rounded-full bg-[#2a1a1a]">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-600 via-red-500 to-orange-500"
                        style={{
                          width: `${Math.min(100, weapon.damage)}%`,
                          transition: "width 0.6s ease",
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(255,255,255,0.15),transparent_30%),radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.12),transparent_30%)]" />
                    </div>
                    <span className="text-[10px] text-blue-100/60">{weapon.damage}</span>
                  </div>
                </div>

                <h3 className="special-font font-dokdo text-2xl sm:text-3xl font-black uppercase text-white drop-shadow-lg">
                  {weapon.name}
                </h3>

                <p className="text-base sm:text-lg text-blue-100/85 drop-shadow">{weapon.desc}</p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {weapon.stats.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase text-blue-50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
