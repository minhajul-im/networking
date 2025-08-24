"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { RocketIcon, RotateCcw, Wifi, WifiOff } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { motion, AnimatePresence } from "framer-motion";
import { fetchClient } from "@/lib/fetch-client";
import { check_server } from "@/api/routes";
import { ApiResponseSuccess } from "@/types/api.response.type";
import { useTranslations } from "next-intl";

export const ServerError = () => {
  const t = useTranslations("SEO");
  const [isRetrying, setIsRetrying] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const checkServerStatus = useCallback(async () => {
    try {
      if (window.location.pathname === "/error-demo") {
        return retryCount >= 2;
      }

      const response = await fetchClient<ApiResponseSuccess>(check_server);
      return response?.code === 200;
    } catch {
      return false;
    }
  }, [retryCount]);

  const handleTryAgain = async () => {
    setIsRetrying(true);
    setRetryCount((prev) => prev + 1);

    const serverIsUp = await checkServerStatus();

    if (serverIsUp) {
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } else {
      setTimeout(() => {
        setIsRetrying(false);
      }, 2000);
    }
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      const serverIsUp = await checkServerStatus();
      if (serverIsUp) {
        window.location.reload();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [checkServerStatus]);
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-destructive/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        className="max-w-md w-full space-y-6 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}>
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}>
          <motion.div
            className="mx-auto w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              type: "spring",
              stiffness: 200,
            }}>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}>
              <RocketIcon className="h-10 w-10 text-destructive" />
            </motion.div>
          </motion.div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            {t("server.title")}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t("server.description")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}>
          <Alert
            variant="destructive"
            className="border-destructive/20 bg-destructive/5">
            <AlertTitle className="flex items-center gap-2">
              <motion.div
                className="mr-2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
                <RocketIcon className="h-4 w-4" />
              </motion.div>
              <p className="text-xl">{t("server.service_unavailable")}</p>
              <motion.div
                className="flex items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}>
                {isOnline ? (
                  <Wifi className="h-3 w-3 text-green-500" />
                ) : (
                  <WifiOff className="h-3 w-3 text-red-500" />
                )}
              </motion.div>
            </AlertTitle>
            <AlertDescription>
              {t("server.support")}
              {retryCount > 0 && (
                <motion.span
                  className="block mt-1 text-xs opacity-70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}>
                  {t("server.retry_attempts", { count: retryCount })}
                </motion.span>
              )}
            </AlertDescription>
          </Alert>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}>
          <Button
            onClick={handleTryAgain}
            disabled={isRetrying}
            className="group relative overflow-hidden">
            <AnimatePresence mode="wait">
              {isRetrying ? (
                <motion.div
                  key="loading"
                  className="flex items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}>
                  <motion.div
                    className="mr-2"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}>
                    <RotateCcw className="h-4 w-4" />
                  </motion.div>
                  {t("server.checking")}
                </motion.div>
              ) : (
                <motion.div
                  key="retry"
                  className="flex items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}>
                  <motion.div
                    className="mr-2"
                    whileHover={{ rotate: 180 }}
                    transition={{ type: "spring", stiffness: 400 }}>
                    <RotateCcw className="h-4 w-4" />
                  </motion.div>
                  {t("server.try_again")}
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>

        <motion.div
          className="text-center text-sm text-muted-foreground pt-8 space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}>
          <p>{t("server.support")}</p>
          <p>{t("server.apology")}</p>
          <motion.p
            className="text-xs mt-4 opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1 }}>
            {t("server.auto_check")}
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};
