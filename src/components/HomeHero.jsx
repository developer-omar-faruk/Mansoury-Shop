import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import hero1 from "../img/hero1.png";
import hero2 from "../img/hero2.png";

const heroData = [
  {
    id: 0,
    img: hero1,
    title: "Transform Your Home with Smart Living Solutions",
  },
  {
    id: 1,
    img: hero2,
    title: "Discover Modern Furniture Designed for Every Lifestyle",
  },
];

function HomeHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroData.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={heroData[index].id}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          exit={{ scale: 1.08 }}
          transition={{ duration: 0.8 }}
          style={{
            backgroundImage: `url(${heroData[index].img})`,
          }}
          className="relative flex h-[50vh] w-full items-center justify-center bg-cover bg-center bg-no-repeat lg:h-[80vh]"
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Content */}
          <div className="relative z-10 max-w-5xl px-5 text-center">
            <motion.h1
              key={heroData[index].title}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{  opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-3xl font-bold leading-tight text-white md:text-5xl lg:text-7xl"
            >
              {heroData[index].title}
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mx-auto mt-6 max-w-2xl text-sm text-gray-200 md:text-lg"
            >
              Discover premium furniture and home essentials designed to
              transform every room into a beautiful, comfortable, and modern
              living space.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{opacity:0}}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-8 flex justify-center gap-4"
            >
              <button className="rounded-full bg-white px-4 py-1 md:px-8 md:py-3 font-semibold text-black transition hover:scale-105">
                Shop Now
              </button>

              <button className="rounded-full border border-white px-4 py-1 md:px-8 md:py-3 font-semibold text-white transition hover:bg-white hover:text-black">
                Explore
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Indicators */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
        {heroData.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => setIndex(item.id)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              width: index === item.id ? 48 : 16,
              backgroundColor:
                index === item.id
                  ? "rgb(255,255,255)"
                  : "rgba(255,255,255,.45)",
            }}
            transition={{ duration: 0.3 }}
            className="h-2 rounded-full"
          />
        ))}
      </div>
    </section>
  );
}

export default HomeHero;