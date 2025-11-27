import { FaDiscord, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

const socialLinks = [
  { href: "https://discord.com", icon: <FaDiscord />, label: "Discord" },
  { href: "https://twitter.com", icon: <FaTwitter />, label: "Twitter" },
  { href: "https://youtube.com", icon: <FaYoutube />, label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="relative mt-10 w-screen overflow-hidden bg-gradient-to-r from-[#0b0c1c] via-[#0f0c2c] to-[#101627] py-14 text-blue-100">
      <div className="aurora" />
      <div className="glow-blob left-[12%] top-[15%] h-56 w-56 bg-[#5d3fd3]" />
      <div className="glow-blob right-[8%] bottom-[8%] h-60 w-60 bg-[#1dc9f3]" />

      <div className="container relative mx-auto flex flex-col gap-10 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-blue-100/70">
              zombies last dawn
            </p>
            <h3 className="special-font font-dokdo text-3xl font-black uppercase text-white md:text-4xl">
              ZOMBIES LAST DAWN
            </h3>
            <p className="mt-2 max-w-xl text-sm text-blue-100/75">
              Instala, busca la info que necesites sin conexión, mapas, controles, armas, aqui lo encontraras.
            </p>
          </div>

          <div className="grid gap-3 text-xs uppercase text-blue-100/70 md:text-right">
            <span className="rounded-full border border-white/10 px-3 py-1">
              PWA ready
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Optimizado offline
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Build 0.1.1
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((link, idx) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 0, scale: 1 }}
                whileHover={{ y: -4, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200, damping: 12, delay: idx * 0.03 }}
                className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white transition hover:bg-white/15"
              >
                <span className="text-lg">{link.icon}</span>
                <span className="text-xs uppercase tracking-wide">{link.label}</span>
              </motion.a>
            ))}
          </div>

          <div className="text-sm text-blue-100/70 md:text-right">
            <p>© 2025 FLUXI STUDIOS. Todos los derechos reservados.</p>
            <p className="text-blue-100/50">Diseñado para la experiencia PWA del shooter 2D.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
