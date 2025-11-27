import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";

import Buttonhero from "./Buttonhero";

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <div ref={heroRef} className="relative h-dvh w-screen overflow-hidden ">
      {!isLoaded && (
        <div className="flex-center absolute inset-0 z-40 bg-black/85 backdrop-blur-sm">
          <div className="loader-hud">
            <div className="loader-ring">
              <div className="loader-dot" />
            </div>
            <img src="/img/logo.png" alt="Logo Zombies Last Dawn" className="h-10 opacity-90" />
            <p className="loader-text">Preparando oleada...</p>
            <p className="loader-sub">Cargando recursos offline</p>
          </div>
        </div>
      )}

      <img
        src="/img/hero.png"
        alt="Hero Zombies Last Dawn"
        onLoad={() => setIsLoaded(true)}
        className="absolute left-0 top-0 size-full object-cover object-center"
      />

      <div
        className="absolute inset-0 z-30 flex items-center justify-center px-6 transition-opacity duration-500"
        style={{ opacity: isLoaded ? 1 : 0 }}
      >
        <div className="text-center text-blue-100 px-2 sm:px-6">
          <h1 className="hero-animate special-font uppercase font-dokdo font-black text-8xl sm:text-9xl md:text-9xl lg:text-9xl tracking-[-0.04em] leading-[0.85]">
            zombies
          </h1>
          <h2 className="hero-animate -mt-2 sm:-mt-10 special-font uppercase font-dokdo font-black text-4xl sm:text-6xl md:text-6xl lg:text-6xl tracking-[-0.04em] leading-[0.85]">
            last dawn
          </h2>
          <p className="hero-animate mx-auto mt-6 max-w-2xl font-general text-xl sm:text-3xl">
           Llega con vida hasta el amanecer, si eres capaz.
          </p>
          <a href="#historia" className="mt-8 flex justify-center sm:mt-10">
            <Buttonhero
              containerClass="hero-animate flex-center gap-1"
              id="watch-trailer"
              title="Explorar"
              leftIcon={<TiLocationArrow />}
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
