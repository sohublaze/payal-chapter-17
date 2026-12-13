import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Letter from "./components/Letter";
import Scrapbook from "./components/Scrapbook";
import Bento from "./components/Bento";
import Finale from "./components/Finale";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = entered ? "" : "hidden";

    if (!entered) {
      window.scrollTo(0, 0);
    }

    return () => {
      html.style.overflow = "";
    };
  }, [entered]);

  return (
    <div className="relative min-h-screen bg-ivory">
      <ScrollProgress />

      <div
        aria-hidden
        className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.16] mix-blend-multiply"
      />

      <AnimatePresence>
        {!entered ? <Intro key="intro" onEnter={() => setEntered(true)} /> : null}
      </AnimatePresence>

      <div
        inert={!entered}
        aria-hidden={!entered}
        className={`transition-[opacity,filter] duration-700 ${
          entered ? "opacity-100 blur-0" : "opacity-60 blur-[2px]"
        }`}
      >
        <Nav visible={entered} />
        <main>
          <Hero started={entered} />
          <Letter />
          <Scrapbook />
          <Bento />
          <Finale />
        </main>
      </div>
    </div>
  );
}
