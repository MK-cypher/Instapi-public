"use client";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {motion} from "framer-motion";

export default function Steps() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-20" id="steps">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">3 Steps to Launch Your API</h2>
          <p className="text-xl text-gray-600">From data file to live API in minutes</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={staggerChildren}
        >
          <motion.div className="text-center" variants={fadeInUp}>
            <div className="w-20 h-20 mx-auto mb-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">📤 Upload</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Drag and drop your CSV or JSON file. We automatically detect the structure and create your schema.
            </p>
          </motion.div>

          <motion.div className="text-center" variants={fadeInUp}>
            <div className="w-20 h-20 mx-auto mb-6 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">⚙️ Configure</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Set permissions, add authentication, and customize your API endpoints. Or use our smart defaults.
            </p>
          </motion.div>

          <motion.div className="text-center" variants={fadeInUp}>
            <div className="w-20 h-20 mx-auto mb-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">🚀 Get URL</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Receive your live API endpoint instantly. Start making requests and integrate with your apps.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
