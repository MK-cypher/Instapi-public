"use client";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {ArrowRight, Database, Zap} from "lucide-react";
import {motion} from "motion/react";

export default function Features() {
  return (
    <section className="bg-white py-20" id="features">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What You Can Do in Minutes</h2>
          <p className="text-xl text-gray-600">Powerful features that make API creation effortless</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={staggerChildren}
        >
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <img src={"feature1.png"} alt="Secure" className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl">🔒 Secure Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Protect your APIs with keys, roles, and IP rules. Enterprise-grade security built in.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">⚡ Instant Deployment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  From upload to live API in under 30 seconds. No servers, no configuration needed.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                  <img src={"feature2.png"} alt="API Key" className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl">🔑 Smart Authentication</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Automatic API key generation with customizable access controls and rate limiting.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                  <Database className="w-8 h-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl">📊 Smart Querying</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Filter, sort, and paginate your data with URL parameters. RESTful by default.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                  <img src={"feature2.png"} alt="Privacy" className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl">🛡️ Data Privacy</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Your data stays secure. GDPR compliant with automatic data encryption.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center">
                  <ArrowRight className="w-8 h-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl">🔄 Real-time Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Update your data anytime. Changes reflect instantly across all API calls.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
