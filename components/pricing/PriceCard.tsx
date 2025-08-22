"use client";

import {useUser} from "@/components/context/UserContext";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {PriceType} from "@/lib/type";
import {Check} from "lucide-react";
import {useEffect, useState} from "react";
import Checkout from "../payment/Checkout";
import FreeCheckout from "../payment/FreeCheckout";
import {fadeInUp} from "@/lib/utils";
import {motion} from "framer-motion";

type props = {
  item: PriceType;
  type: "monthly" | "annual";
  i: number;
};

export default function PriceCard({item, type, i}: props) {
  const [price, setPrice] = useState(item.price.monthly.amount);
  const {user} = useUser();

  useEffect(() => {
    let interval: any;
    let counter = price;
    if (type == "annual") {
      interval = setInterval(() => {
        counter++;
        if (counter >= item.price.annual.amount) {
          setPrice(item.price.annual.amount);
          clearInterval(interval);
          return;
        }
        setPrice(counter);
      }, 10 / (i + 1));
    }

    if (type == "monthly") {
      interval = setInterval(() => {
        counter--;
        if (counter <= item.price.monthly.amount) {
          setPrice(item.price.monthly.amount);
          clearInterval(interval);
          return;
        }
        setPrice(counter);
      }, 10 / (i + 1));
    }

    return () => {
      clearInterval(interval);
    };
  }, [type]);
  return (
    <motion.div variants={fadeInUp}>
      <Card className="h-full border-2 hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="text-center pb-8">
          <CardTitle className="text-2xl">{item.type}</CardTitle>
          <div className="flex items-end justify-center mb-2">
            <div className={`text-5xl font-bold ${i == 1 && "text-primary"}`}>${price}</div>
            <div className="text-muted-foreground">{type == "annual" ? "/yr" : "/mo"}</div>
          </div>
          <CardDescription className="text-lg mt-2">{item.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col h-full justify-between">
          <div className="space-y-3">
            {item.features.map((feature, i2) => (
              <div key={i2} className="flex items-center">
                <Check className="w-5 h-5 text-green-600 mr-3" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 max-sm:w-full">
            {item.type == "FREE" && user ? <FreeCheckout /> : <Checkout priceId={item.price[type].id} />}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
