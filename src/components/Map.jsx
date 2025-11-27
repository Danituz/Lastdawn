import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { FaCrosshairs, FaMedkit, FaMapMarkerAlt, FaFlagCheckered } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const zones = [
  { name: "Punto de entrada", note: "Zona inicial, munición básica", icon: <FaMapMarkerAlt /> },
  { name: "Bloque Sur", note: "Botiquín y recarga", icon: <FaMedkit /> },
  { name: "Garaje Este", note: "Armas primarias", icon: <FaCrosshairs /> },
  { name: "Baliza Norte", note: "Objetivo de extracción", icon: <FaFlagCheckered /> },
];

const Map = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".map-heading", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".map-heading",
          start: "top 85%",
        },
      });

      gsap.from(".map-image", {
        opacity: 0,
        scale: 0.94,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".map-image",
          start: "top 80%",
        },
      });

      gsap.from(".map-meta", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".map-meta",
          start: "top 90%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative bg-black py-20 px-5 md:py-28">
      <div className="container mx-auto max-w-6xl">
        <div className="map-heading flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/60">
              mapa
            </p>
            <h3 className="special-font font-dokdo text-3xl font-black uppercase text-white md:text-5xl">
              zona de cuarentena
            </h3>
            <p className="mt-2 max-w-2xl text-blue-100/70 text-lg sm:text-lg">
              Visualiza el diagrama actual de Zombies Last Dawn: puntos de
              entrada, rutas seguras y amenazas identificadas.
            </p>
          </div>
          <div className="map-meta flex flex-wrap gap-2 text-xs uppercase text-blue-100/60">
            <span className="rounded-full border border-white/10 px-3 py-1">
              Actualizable
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Marcadores dinámicos
            </span>
          </div>
        </div>

        <div className="map-image relative mt-10 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          <img
            src="/img/mapa.jpeg"
            alt="Mapa del videojuego"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
          <div className="pointer-events-none absolute left-6 top-6 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase text-white">
            v0.1 placeholder
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-4">
          {zones.map((zone) => (
            <div
              key={zone.name}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-blue-100/80"
            >
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white">
                {zone.icon}
              </div>
              <div>
                <div className="text-[11px] uppercase text-blue-100/60">{zone.name}</div>
                <p>{zone.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Map;
