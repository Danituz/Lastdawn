import { motion } from "framer-motion";
import { FaCog, FaBullseye, FaRocket } from "react-icons/fa";

const newsItems = [
  {
    title: "Parche 0.1.1",
    text: "Balance de daños: la granada mantiene 200 de daño, mejoras en retroceso de M4A1.",
    tag: "Balance",
    icon: <FaCog />,
  },
  {
    title: "Nuevo objetivo",
    text: "Se añadió botiquín en la zona sur del mapa. Sigue la flecha para reabastecerte.",
    tag: "Objetivos",
    icon: <FaBullseye />,
  },
  {
    title: "Optimizando",
    text: "Mejoras de rendimiento para modo offline y precarga de assets en PWA.",
    tag: "PWA",
    icon: <FaRocket />,
  },
];

const News = () => {
  return (
    <section id="noticias" className="bg-black px-6 py-20 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
              actualizaciones
            </p>
            <h2 className="special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
              noticias
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {newsItems.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
            >
              <div className="flex items-center justify-between text-[11px] uppercase text-blue-100/70">
                <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.tag}</span>
                </span>
                <span className="text-blue-100/60">Build</span>
              </div>
              <h3 className="mt-3 special-font font-dokdo text-xl font-black uppercase text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-blue-100/80">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
