"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import ReactLenis from "lenis/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
};

const CharacterV1 = ({ char, index, centerIndex, scrollYProgress }: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);

  return (
    <motion.span
      className={cn("inline-block text-orange-500", isSpace && "w-4")}
      style={{ x, rotateX }}
    >
      {char === " " ? "\u00a0" : char}
    </motion.span>
  );
};

const CharacterV2 = ({ char, index, centerIndex, scrollYProgress }: CharacterProps) => {
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [Math.abs(distanceFromCenter) * 50, 0]);

  return (
    <motion.img
      src={char}
      alt=""
      aria-hidden="true"
      className="h-12 w-12 shrink-0 object-contain will-change-transform sm:h-16 sm:w-16"
      style={{ x, scale, y, transformOrigin: "center" }}
    />
  );
};

const CharacterV3 = ({ char, index, centerIndex, scrollYProgress }: CharacterProps) => {
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 90, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [-Math.abs(distanceFromCenter) * 20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);

  return (
    <motion.img
      src={char}
      alt=""
      aria-hidden="true"
      className="h-12 w-12 shrink-0 object-contain will-change-transform sm:h-16 sm:w-16"
      style={{ x, rotate, y, scale, transformOrigin: "center" }}
    />
  );
};

const MAC_ICONS = [
  "https://cdn.21st.dev/assets/mirror/1d/1d364b72c9eaf1fe37d17ca88cd8fb541308dc0f3b09e2ab3b824f380b3493d5.svg",
  "https://cdn.21st.dev/assets/mirror/2f/2f86fca501dfed321a62f28743f29d9dd738dac91668eac5260ab746d1ef8840.svg",
  "https://cdn.21st.dev/assets/mirror/c6/c6c80c9ba890e199e94d35340fb4cf2d5790f339d9846800d68283e3e58e6031.svg",
  "https://cdn.21st.dev/assets/mirror/3b/3bf8cceead820aec50d4ee825a3fd02c5a1cd6665cc9cf4cbf3d9c8861a204bb.svg",
  "https://cdn.21st.dev/assets/mirror/66/6698757ee85997e8167b2eacaff8395d6987954185488f2e90b88ef387fec6c7.svg",
  "https://cdn.21st.dev/assets/mirror/b1/b17d2a2b592a06252efef522d5205f0c7a958f748d40df1011ed081417e42f85.svg",
];

function Bracket({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
}

export function Skiper31() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const targetRef2 = useRef<HTMLDivElement | null>(null);
  const targetRef3 = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const { scrollYProgress: scrollYProgress2 } = useScroll({ target: targetRef2 });
  const { scrollYProgress: scrollYProgress3 } = useScroll({ target: targetRef3 });

  const text = "see more from ";
  const characters = text.split("");
  const centerIndex = Math.floor(characters.length / 2);
  const iconCenterIndex = Math.floor(MAC_ICONS.length / 2);

  return (
    <ReactLenis root>
      <main className="w-full bg-[#f5f4f3] text-black">
        <div className="absolute left-1/2 top-22 z-10 grid -translate-x-1/2 justify-items-center gap-6 text-center">
          <span className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-50 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-[#f5f4f3] after:to-black after:content-['']">
            Scroll to see more
          </span>
        </div>

        <section
          ref={targetRef}
          aria-label="Animated text"
          className="relative box-border flex min-h-[180vh] items-center justify-center gap-[2vw] overflow-hidden bg-[#f5f4f3] p-[5vw]"
        >
          <div
            className="w-full max-w-4xl text-center font-display text-4xl font-bold uppercase tracking-tighter sm:text-6xl"
            style={{ perspective: "500px" }}
          >
            {characters.map((char, index) => (
              <CharacterV1
                key={`${char}-${index}`}
                char={char}
                index={index}
                centerIndex={centerIndex}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </section>

        <section
          ref={targetRef2}
          aria-label="Technology stack animation"
          className="relative -mt-[80vh] box-border flex min-h-[180vh] flex-col items-center justify-center gap-8 overflow-hidden bg-[#f5f4f3] p-[5vw]"
        >
          <p className="flex items-center justify-center gap-3 text-center text-lg font-medium tracking-tight sm:text-2xl">
            <Bracket className="h-9 text-black sm:h-12" />
            <span>integrate with your fav tech stack</span>
            <Bracket className="h-9 scale-x-[-1] text-black sm:h-12" />
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            {MAC_ICONS.map((char, index) => (
              <CharacterV2
                key={char}
                char={char}
                index={index}
                centerIndex={iconCenterIndex}
                scrollYProgress={scrollYProgress2}
              />
            ))}
          </div>
        </section>

        <section
          ref={targetRef3}
          aria-label="Rotating technology stack animation"
          className="relative -mt-[75vh] box-border flex min-h-[180vh] flex-col items-center justify-center gap-8 overflow-hidden bg-[#f5f4f3] p-[5vw]"
        >
          <p className="flex items-center justify-center gap-3 text-center text-lg font-medium tracking-tight sm:text-2xl">
            <Bracket className="h-9 text-black sm:h-12" />
            <span>integrate with your fav tech stack</span>
            <Bracket className="h-9 scale-x-[-1] text-black sm:h-12" />
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-8"
            style={{ perspective: "500px" }}
          >
            {MAC_ICONS.map((char, index) => (
              <CharacterV3
                key={char}
                char={char}
                index={index}
                centerIndex={iconCenterIndex}
                scrollYProgress={scrollYProgress3}
              />
            ))}
          </div>
        </section>
      </main>
    </ReactLenis>
  );
}

export { CharacterV1, CharacterV2, CharacterV3 };
