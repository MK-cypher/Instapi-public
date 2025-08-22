"use client";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {motion} from "framer-motion";
import Cta from "../Cta";

export default function CtaSection() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          className="max-w-3xl mx-auto space-y-8 "
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={staggerChildren}
        >
          <motion.h2 className="text-5xl font-bold leading-tight text-white" variants={fadeInUp}>
            Start turning your files into real APIs today
          </motion.h2>
          <motion.p className="text-xl opacity-90 text-white" variants={fadeInUp}>
            🔥 No code. No config. No limits.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Cta variant="outline" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
