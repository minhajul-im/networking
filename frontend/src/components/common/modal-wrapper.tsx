"use client";

import {
  forwardRef,
  useState,
  useEffect,
  ReactNode,
  MouseEvent,
  useImperativeHandle,
} from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "motion/react";

type ModalWrapperProps = {
  title?: string;
  onHide?: () => void;
  width?: string;
  children: ReactNode;
};

export type ModalWrapperRef = {
  open: () => void;
  close: () => void;
};

export const ModalWrapper = forwardRef<ModalWrapperRef, ModalWrapperProps>(
  ({ title, onHide, width = "max-w-md", children }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }));

    useEffect(() => {
      setMounted(true);
      return () => setMounted(false);
    }, []);

    const handleClose = () => {
      setIsOpen(false);
      if (onHide) onHide();
    };

    const handlePropagation = (e: MouseEvent) => {
      e.stopPropagation();
    };

    if (!mounted) return null;

    const portalTarget =
      typeof window !== "undefined"
        ? document.getElementById("root-modal")
        : null;
    if (!portalTarget) return null;

    return createPortal(
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}>
            <motion.div
              className={cn(
                "bg-white pl-4 md:pl-6 pb-4 md:pb-6 pt-1 md:pt-3 pr-1 md:pr-3 shadow-xl rounded-lg w-full h-auto relative",
                width
              )}
              onClick={handlePropagation}
              initial={{ opacity: 0, scale: 0.9, y: -30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.25 }}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold line-clamp-1">{title}</h2>
                <div className="size-10">
                  <Button onClick={handleClose} variant="ghost" size="icon">
                    <X />
                  </Button>
                </div>
              </div>
              <div
                className="mr-3 bg-white h-auto overflow-y-auto"
                style={{ maxHeight: "80vh" }}>
                {children}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      portalTarget
    );
  }
);

ModalWrapper.displayName = "ModalWrapper";
