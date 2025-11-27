import { FaDiscord, FaTwitter, FaYoutube } from "react-icons/fa";

const links = [
  { label: "Discord", href: "https://discord.com", icon: <FaDiscord /> },
  { label: "Twitter", href: "https://twitter.com", icon: <FaTwitter /> },
  { label: "YouTube", href: "https://youtube.com", icon: <FaYoutube /> },
];

const Community = () => {
  return (
    <section
      id="comunidad"
      className="bg-gradient-to-b from-black via-[#0c0c1a] to-black px-6 py-16 md:px-12"
    >
      <div className="container mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
        <p className="font-general text-[11px] uppercase tracking-[0.3em] text-blue-100/70">
          comunidad
        </p>
        <h2 className="mt-2 special-font font-dokdo text-4xl font-black uppercase text-white md:text-5xl">
          conecta y comparte
        </h2>
        <p className="mt-2 text-blue-100/70 text-base sm:text-lg">
          Comparte feedback, reporta bugs y recibe actualizaciones de Zombies Last Dawn.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-white transition hover:bg-white/10"
              target="_blank"
              rel="noreferrer"
            >
              <span className="text-lg">{link.icon}</span>
              <span className="text-sm uppercase tracking-wide">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Community;
