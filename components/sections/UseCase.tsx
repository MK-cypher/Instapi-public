"use client";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {fadeInUp, staggerChildren} from "@/lib/utils";
import {motion} from "framer-motion";
import {Code, Star, Users} from "lucide-react";

export default function UseCase() {
  return (
    <section className="bg-white py-20" id="use-cases">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Built For Makers, Builders, and Teams</h2>
          <p className="text-xl text-gray-600">Perfect for every use case</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{once: true}}
          variants={staggerChildren}
        >
          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-blue-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4">
                  <img src={"usecase1.jpg"} alt="No-Code Maker" className="w-full h-full object-cover rounded-full" />
                </div>
                <CardTitle className="text-xl">🧠 No-Code Makers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Connect APIs to tools like Retool, Zapier, or Bubble. Build powerful apps without coding.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-green-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4">
                  <img src={"usecase2.jpg"} alt="Developer" className="w-full h-full object-cover rounded-full" />
                </div>
                <CardTitle className="text-xl">👨‍💻 Developers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Rapid prototyping and MVP development. Focus on features, not infrastructure setup.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-purple-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                  <img src={"usecase3.png"} alt="Data Scientist" className="w-10 h-10" />
                </div>
                <CardTitle className="text-xl">📊 Data Scientists</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Share datasets and models instantly. No need to wait for backend team availability.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-orange-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl">🏢 Product Teams</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Validate ideas quickly with real data. Test concepts before investing in full development.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-teal-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center">
                  <Code className="w-8 h-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl">🎓 Educators</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Teach API concepts with real examples. Students can experiment with live data instantly.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-red-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle className="text-xl">🚀 Startups</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Launch faster with instant APIs. Reduce time-to-market and focus on customer validation.
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
