import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });

    gsap.from(".about-heading", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
      },
    });

    gsap.from(".about-meta", {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: "#about",
        start: "top 75%",
      },
    });

    gsap.from(".about-card", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: ".about-grid",
        start: "top 80%",
      },
    });
  });

  return (
    <div id="historia" className="min-h-screen w-screen bg-black pt-36">
      <div className="relative mb-8 flex flex-col items-center gap-5">
        <p className="font-general text-neutral-100 text-2xl uppercase md:text-2xl">
          historia
        </p>

        <AnimatedTitle
          title="El ultimo Centinela"
          containerClass="about-heading mt-5 !text-neutral-100 text-center"
        />

        <p className="about-heading mx-auto max-w-2xl text-center font-general text-xl sm:text-3xl text-gray-400">
          Vista cenital, cinco oleadas y una ciudad en cuarentena. Sigues las
          flechas para sobrevivir: munición, armas, botiquines y extracción. El
          amanecer eterno se acerca y cada objetivo cuenta.
        </p>

        <div className="about-heading mt-4 flex flex-wrap justify-center gap-3 text-[11px] uppercase text-neutral-200">
          <span className="about-meta rounded-full border border-white/10 px-4 py-1">
            Rutas seguras
          </span>
          <span className="about-meta rounded-full border border-white/10 px-4 py-1">
            Última transmisión
          </span>
          <span className="about-meta rounded-full border border-white/10 px-4 py-1">
            Zona roja
          </span>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="/img/historia.png"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>

    </div>
  );
};

export default About;
