import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";
import { motion } from "motion/react";

export const NoSummary = () => {
  const t = useTranslations("Checkout");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("order_summary")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
              repeat: 1,
              repeatType: "reverse",
            }}>
            <ShoppingCart className="mx-auto h-16 w-16 text-gray-400" />
          </motion.div>
          <h2 className="text-2xl font-semibold text-foreground">
            {t("errors.cart_empty_title")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("errors.cart_empty_desc")}
          </p>
          <Button
            variant="active"
            className="transition-transform hover:scale-105">
            <Link href="/products">{t("browse_product")}</Link>
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  );
};
