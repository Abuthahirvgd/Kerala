import React from "react";
import { motion } from "framer-motion";

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  light = false
}) {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const isLeft = align === "left";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`mb-16 flex flex-col ${isLeft ? "items-start text-left" : "items-center text-center"}`}
    >
      {subtitle && (
        <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase mb-3">
          {subtitle}
        </span>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl font-extrabold tracking-tight ${
          light ? "text-white" : "text-[#002147]"
        }`}
      >
        {title}
      </h2>
      <div className={`h-1 bg-[#C8A951] rounded-full mt-4 ${isLeft ? "w-16" : "w-24 mx-auto"}`} />
    </motion.div>
  );
}
