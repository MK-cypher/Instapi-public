"use client";
import {prices} from "@/lib/consts";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {motion} from "framer-motion";
import {useState} from "react";
import PriceCard from "../pricing/PriceCard";
import PriceType from "../pricing/PriceType";

export default function Pricing({minimal}: {minimal?: boolean}) {
  const [type, setType] = useState<"monthly" | "annual">("monthly");

  return (
    <section className={`bg-white ${!minimal ? "py-20" : "py-5 mt-5"}`} id="pricing">
      <div className="container mx-auto px-4">
        {!minimal ? (
          <motion.div
            className="text-center mb-10"
            initial="initial"
            whileInView="animate"
            viewport={{once: true}}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Start free, scale as you grow</p>
          </motion.div>
        ) : (
          <></>
        )}

        <PriceType type={type} setType={setType} />

        <motion.div
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-10"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={staggerChildren}
        >
          {prices.map((item, i) => (
            <PriceCard key={i} item={item} i={i} type={type} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
