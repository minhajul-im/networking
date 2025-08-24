"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { CartDropdown } from "./cart";
import { LanguageSelector } from "./language";
import { AuthButtons } from "./auth";
import { useGetUserCart } from "@/controllers/user-cart.controller";
import { useConfig } from "./provider/config";
import { Marquee } from "./marquee";

export const FrontStoreHeader = () => {
  useGetUserCart();

  const { config } = useConfig();
  const pathname = usePathname();
  const t = useTranslations("Header");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menus = [
    { id: 1, title: "home", path: "/" },
    { id: 2, title: "products", path: "/products" },
    { id: 3, title: "our_presence", path: "/our-presence" },
    { id: 4, title: "blogs", path: "/blogs" },
    { id: 5, title: "contact", path: "/contact" },
  ];

  return (
    <>
      <Marquee />
      <header className="sticky top-0 z-50 w-full backdrop-blur-lg transition-all duration-300">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground">
              F
            </div>
            <span>{config?.siteName}</span>
          </Link>

          <nav className="hidden md:flex gap-8">
            {menus.map((menu) => (
              <Link
                key={menu.id}
                href={menu.path}
                className={`text-sm font-medium transition-colors hover:text-foreground ${
                  pathname === menu.path
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}>
                {t(`nav.${menu.title}`)}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex gap-4 items-center">
            <CartDropdown />
            <LanguageSelector />
            <AuthButtons />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <CartDropdown />
            <LanguageSelector />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 inset-x-0 bg-background/95 backdrop-blur-lg border-b">
            <div className="container py-4 flex flex-col gap-2 px-4">
              {menus.map((menu) => (
                <Link
                  key={menu.id}
                  href={menu.path}
                  className={`h-9 text-sm font-medium rounded-lg hover:bg-accent hover:text-accent-foreground pl-4 flex items-center justify-start ${
                    pathname === menu.path
                      ? "text-foreground bg-accent"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}>
                  {t(`nav.${menu.title}`)}
                </Link>
              ))}
              <AuthButtons />
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
};
