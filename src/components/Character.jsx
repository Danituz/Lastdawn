import { motion } from "framer-motion";

const Character = () => {
  return (
    <section
      id="personaje"
      className="relative overflow-hidden bg-gradient-to-b from-black via-[#0c0c1a] to-black px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="special-font font-dokdo text-center text-5xl sm:text-6xl md:text-7xl font-black uppercase text-white">
              "el centinela"
            </h2>
          </div>
        </div>

        <div className="mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-[1px] shadow-2xl"
          >
            <img
              src="/img/josh-ashton.png"
              alt="Josh Ashton"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative z-10 flex min-h-[420px] flex-col justify-end gap-3 rounded-2xl bg-black/40 p-6 md:min-h-[520px]">
              <div className="flex items-center gap-3 text-[11px] uppercase text-blue-100/70">
                <span className="rounded-full border border-white/10 px-3 py-1">Salud alta</span>
                <span className="rounded-full border border-white/10 px-3 py-1">Resistencia</span>
              </div>
              <h3 className="special-font font-dokdo text-4xl sm:text-5xl font-black uppercase text-white">
                Josh Ashton
              </h3>
              <p className="text-base sm:text-lg text-blue-100/85">
                Vanguardia y explorador de Last Dawn. Ex-soldado que domina la
                ciudad en cuarentena: coloca pings, marca rutas seguras y
                prioriza munición, armas y botiquines antes de cada oleada.
                Sobrevivió al amanecer eterno gracias a su disciplina militar y
                conocimiento del terreno.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Character;
