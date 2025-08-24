"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BannerShimmer } from "@/shimmers/banner";

interface AnimatedCarouselProps {
  isLoading: boolean;
  slides?: string[];
  autoPlayInterval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
}

const DEFAULT_SLIDES = [
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
  "/placeholder.svg?height=400&width=800",
];

export const BannerSection = ({
  isLoading,
  slides = DEFAULT_SLIDES,
  autoPlayInterval = 3000,
  showControls = true,
  showIndicators = true,
}: AnimatedCarouselProps) => {
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const slidesToShow = slides?.length > 0 ? slides : DEFAULT_SLIDES;

  const goToSlide = useCallback(
    (index: number, dir: "left" | "right") => {
      if (isAnimating) return;

      setDirection(dir);
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    },
    [isAnimating]
  );

  const goToNextSlide = useCallback(() => {
    const newIndex = (currentIndex + 1) % slidesToShow.length;
    goToSlide(newIndex, "right");
  }, [currentIndex, goToSlide, slidesToShow.length]);

  const goToPrevSlide = useCallback(() => {
    const newIndex =
      (currentIndex - 1 + slidesToShow.length) % slidesToShow.length;
    goToSlide(newIndex, "left");
  }, [currentIndex, goToSlide, slidesToShow.length]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      goToNextSlide();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [currentIndex, goToNextSlide, autoPlayInterval, isPaused]);

  return isLoading ? (
    <BannerShimmer />
  ) : (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}>
      <div className="relative aspect-[16/4] w-full overflow-hidden cursor-grab">
        {slidesToShow?.map((img: string, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 w-full aspect-[16/4] transition-transform duration-500 ease-in-out",
              index === currentIndex
                ? "translate-x-0 opacity-100"
                : direction === "right"
                ? index ===
                  (currentIndex - 1 + slidesToShow.length) % slidesToShow.length
                  ? "-translate-x-full opacity-0"
                  : "translate-x-full opacity-0"
                : index === (currentIndex + 1) % slidesToShow.length
                ? "translate-x-full opacity-0"
                : "-translate-x-full opacity-0"
            )}>
            <Image
              alt="slider"
              fill
              src={img || "/placeholder.svg"}
              className="object-cover absolute w-full h-full"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {showControls && slidesToShow.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2"
            onClick={goToPrevSlide}
            disabled={isAnimating}>
            <ChevronLeft />
            <span className="sr-only">Previous slide</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2"
            onClick={goToNextSlide}
            disabled={isAnimating}>
            <ChevronRight />
            <span className="sr-only">Next slide</span>
          </Button>
        </>
      )}
      {showIndicators && slidesToShow.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {slidesToShow?.map((_, index: number) => (
            <div
              key={index}
              role="button"
              className={cn(
                "w-1.5 sm:w-2.5 h-1.5 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                index === currentIndex
                  ? "bg-white w-4 sm:w-6"
                  : "bg-white/50 hover:bg-white/80"
              )}
              onClick={() =>
                goToSlide(index, index > currentIndex ? "right" : "left")
              }
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
