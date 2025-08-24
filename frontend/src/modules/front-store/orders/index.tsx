"use client";

import { motion } from "framer-motion";
import { Construction, Clock, Sparkles, ArrowLeft, Bell } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "next-intl";

interface Feature {
  icon: string;
  text: string;
}

export const OrderDetails = () => {
  const t = useTranslations("OrderOnProgress");

  const features = t.raw("feature_card.features") as Feature[];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 pb-16 sm:pb20">
      <div className="max-w-3xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}>
            <Button variant="ghost" className="mb-4">
              <Link href="/" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t("back_button")}
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center space-y-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="flex justify-center">
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-full border-4 border-orange-200">
                  <Construction className="w-16 h-16 text-orange-600" />
                </motion.div>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.3,
                    }}
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${10 + (i % 2) * 80}%`,
                    }}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                {t("main_title")}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent ml-2">
                  {t("amazing_text")}
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {t("subtitle")}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}>
              <Card className="border-2 border-dashed border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 backdrop-blur-sm">
                <CardContent className="p-3 sm:p-8">
                  <div className="flex items-center justify-center space-x-3 mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                      }}>
                      <Sparkles className="w-8 h-8 text-purple-600" />
                    </motion.div>
                    <Clock className="w-8 h-8 text-blue-600" />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}>
                      <Bell className="w-8 h-8 text-green-600" />
                    </motion.div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                    {t("feature_card.title")}
                  </h2>

                  <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                    {t("feature_card.description")}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
                        className="bg-white/80 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-2">{feature.icon}</div>
                        <p className="text-sm font-medium text-gray-700">
                          {feature.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}>
                      <Button className="w-full sm:w-auto">
                        <Link href="/">
                          {t("feature_card.buttons.continue_shopping")}
                        </Link>
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        className="w-full sm:w-auto bg-transparent">
                        <Link href="/contact">
                          {t("feature_card.buttons.contact_support")}
                        </Link>
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex justify-center items-center space-x-2">
              <span className="text-gray-500 text-sm">
                {t("progress_text")}
              </span>
              <div className="flex space-x-1">
                {[0, 1, 2, 3, 4].map((index) => (
                  <motion.div
                    key={index}
                    className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.2,
                    }}
                  />
                ))}
              </div>
              <span className="text-gray-500 text-sm">
                {t("progress_percentage")}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
