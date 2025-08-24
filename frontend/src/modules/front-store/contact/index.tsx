"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useConfig } from "@/layouts/front-store/provider/config";
import { useTranslations } from "next-intl";

export const ContactPage = () => {
  const { config } = useConfig();

  const t = useTranslations("Contact");

  const contactInfo = [
    {
      icon: Phone,
      title: t("contact_methods.phone"),
      value: config?.phone as string,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: Mail,
      title: t("contact_methods.email"),
      value: config?.email as string,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      icon: MapPin,
      title: t("contact_methods.location"),
      value: config?.location as string,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {t("get_in")}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("touch")}
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {t("page_subtitle")}
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="px-4 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.98 }}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <motion.div
                    className="block h-full"
                    whileHover={{ scale: 1.02 }}>
                    <div className="text-center space-y-6">
                      <motion.div
                        initial={{ rotate: 0 }}
                        whileHover={{ rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${item.bgColor} mb-4`}>
                        <item.icon className={`w-8 h-8 ${item.color}`} />
                      </motion.div>

                      <div className="space-y-3">
                        <h3 className="text-2xl font-semibold text-gray-900">
                          {item.title}
                        </h3>

                        <motion.div
                          className={`text-lg font-medium ${item.color} `}
                          whileHover={{ scale: 1.05 }}>
                          {item.value}
                        </motion.div>
                      </div>

                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ opacity: 1 }}>
                        <div
                          className={`w-full h-1 ${item.bgColor} rounded-full`}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="px-4 pb-20">
        <div className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-gray-900 to-gray-800 text-white">
            <CardContent className="p-3 sm:p-8 text-center">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-full mb-4">
                <Clock className="w-6 h-6" />
              </motion.div>

              <h3 className="text-2xl font-semibold mb-4">
                {t("business_hours.title")}
              </h3>

              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between items-center">
                  <span className="mr-2">{t("business_hours.weekdays")}</span>
                  <span className="font-medium">
                    {t("business_hours.weekdays_time")}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>{t("business_hours.saturday")}</span>
                  <span className="font-medium">
                    {t("business_hours.saturday_time")}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>{t("business_hours.sunday")}</span>
                  <span className="font-medium">
                    {t("business_hours.sunday_time")}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-400 mt-4">
                {t("business_hours.timezone_note")}
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 1.5,
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
};
