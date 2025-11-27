import { motion } from "framer-motion";

const enemies = [
  {
    name: "Zombie normal",
    speed: "Lenta",
    resist: "Baja",
    threat: "Avanza en grupo, ideal para farmear munición inicial.",
    color: "from-emerald-400/20 via-emerald-500/10 to-transparent",
    image: "/img/zombie-normal.png",
    role: "Oleadas 1-2",
    damageLabel: "Bajo",
    tips: ["Evita rodeos", "Usa pistola/SMG"],
    speedValue: 45,
    resistValue: 35,
    damageValue: 30,
  },
  {
    name: "Sprinter",
    speed: "Alta",
    resist: "Media",
    threat: "Corre y flanquea; apunta a piernas o usa escopeta.",
    color: "from-cyan-400/20 via-blue-500/10 to-transparent",
    image: "/img/spitter.png",
    role: "Oleadas 2-4",
    damageLabel: "Medio",
    tips: ["Apunta a piernas", "Escopeta/SMG"],
    speedValue: 90,
    resistValue: 55,
    damageValue: 60,
  },
  {
    name: "Tanque",
    speed: "Media",
    resist: "Muy alta",
    threat: "Recibe mucho daño; usa granadas y armas de alto DPS.",
    color: "from-amber-400/25 via-orange-500/15 to-transparent",
    image: "/img/tank.png",
    role: "Oleada 5",
    damageLabel: "Alto",
    tips: ["Granadas", "Armas de alto DPS"],
    speedValue: 55,
    resistValue: 95,
    damageValue: 85,
  },
];

const Enemies = () => {
  return (
    <section id="enemigos" className="bg-black px-6 py-20 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
              tipos de zombi
            </p>
            <h2 className="special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
              oleadas y amenazas
            </h2>
            <p className="mt-2 text-blue-100/70 text-lg sm:text-lg">
              Tres arquetipos: normal, sprinter y tanque. Adapta tu arsenal y
              posición según la oleada.
            </p>
          </div>
          <div className="text-xs uppercase text-blue-100/70">Preparado para offline</div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {enemies.map((enemy, idx) => (
            <motion.article
              key={enemy.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={enemy.image}
                  alt={enemy.name}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${enemy.color}`}
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] uppercase text-blue-50">
                  {enemy.role}
                </span>
              </div>

              <div className="flex h-full flex-col gap-3 bg-black/70 p-5">
                <div className="text-[11px] uppercase text-blue-100/70">Oleada {idx + 1}</div>
                <h3 className="special-font font-dokdo text-xl sm:text-2xl font-black uppercase text-white drop-shadow">
                  {enemy.name}
                </h3>
                <p className="text-base sm:text-lg text-blue-100/85">{enemy.threat}</p>
                <div className="grid gap-2 text-[11px] uppercase text-blue-100/70">
                  <div>
                    <span className="mb-1 block text-blue-100/60">Velocidad: {enemy.speed}</span>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-black/40">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
                        style={{ width: `${enemy.speedValue}%`, transition: "width 0.6s ease" }}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="mb-1 block text-blue-100/60">Resistencia: {enemy.resist}</span>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-black/40">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 via-green-500 to-lime-400"
                        style={{ width: `${enemy.resistValue}%`, transition: "width 0.6s ease" }}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="mb-1 block text-blue-100/60">Daño: {enemy.damageLabel}</span>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-black/40">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 via-red-500 to-orange-400"
                        style={{ width: `${enemy.damageValue}%`, transition: "width 0.6s ease" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {enemy.tips.map((tip) => (
                    <span
                      key={tip}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] uppercase text-blue-50"
                    >
                      {tip}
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

export default Enemies;
