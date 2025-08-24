"use client";

import React from "react";
import { motion, MotionProps } from "motion/react";

type AnimationWrapperProps = {
  children: React.ReactNode;
} & MotionProps;

export const AnimationWrapper = ({
  children,
  ...motionProps
}: AnimationWrapperProps) => {
  return <motion.div {...motionProps}>{children}</motion.div>;
};
