"use client";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {motion} from "motion/react";
import Cta from "../Cta";
import {Badge} from "../ui/badge";

export default function Hero() {
  return (
    <section className="container mx-auto px-4 py-20 pt-36">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div className="space-y-8" initial="initial" animate="animate" variants={staggerChildren}>
          <motion.div variants={fadeInUp}>
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">🚀 No Code Required</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Convert CSV or JSON Into <span className="text-blue-600">Live APIs</span>
              <br /> <span>No</span> Code Needed
            </h1>
          </motion.div>

          <motion.p className="text-xl text-gray-600 leading-relaxed" variants={fadeInUp}>
            Upload your data. Get an instant API. No backend required. Transform your static files into powerful,
            queryable endpoints in seconds.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4" variants={fadeInUp}>
            <Cta variant="primary" />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.8, delay: 0.2}}
        >
          <img src={"hero.gif"} alt="File upload animation" className="max-w-full h-auto rounded-2xl shadow-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
