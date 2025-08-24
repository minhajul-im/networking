import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown } from "lucide-react";

export const Description = ({ description }: { description?: string }) => {
  const t = useTranslations("Product");
  const [isExpanded, setIsExpanded] = useState(false);

  if (!description || description.trim() === "") return null;

  const isBangla = /[অ-হ]/.test(description);
  const separator = isBangla ? "।" : ".";

  const descriptionLines = description
    .split(separator)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (descriptionLines?.length === 0) return null;

  const mobilePreviewLines = descriptionLines.slice(0, 2);
  const remainingLines = descriptionLines.slice(2);

  return (
    <div className="my-4">
      <h3 className="text-xl md:text-2xl font-semibold mb-4 uppercase tracking-wide">
        {t("benefits")}
      </h3>

      <ul className="space-y-2">
        {mobilePreviewLines?.map((text, index) => (
          <Item
            text={text}
            key={`${text}-${index}`}
            index={index}
            separator={separator}
            length={remainingLines?.length}
          />
        ))}

        <div className="md:hidden">
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}>
                {remainingLines?.map((text, index) => (
                  <Item
                    text={text}
                    key={`${text}-${index}`}
                    index={index}
                    separator={separator}
                    length={remainingLines?.length}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden md:block">
          {remainingLines?.map((text, index) => (
            <Item
              text={text}
              key={`${text}-${index}`}
              index={index}
              separator={separator}
              length={remainingLines?.length}
            />
          ))}
        </div>
      </ul>

      {remainingLines?.length > 0 && (
        <div className="md:hidden mt-3">
          <div
            role="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-info text-sm font-medium flex items-center gap-1">
            {isExpanded ? (
              <>
                <span>{t("see_less")}</span>
                <motion.span
                  animate={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}>
                  <ArrowDown className="w-4 h-4 text-info" />
                </motion.span>
              </>
            ) : (
              <>
                <span>{t("see_more")}</span>
                <motion.span
                  animate={{ rotate: 0 }}
                  transition={{ duration: 0.3 }}>
                  <ArrowDown className="w-4 h-4 text-info" />
                </motion.span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface PropsItem {
  text: string;
  index: number;
  separator: string;
  length: number;
}

const Item = ({ text, index, separator, length }: PropsItem) => {
  return (
    <li key={`${text}-${index}`} className="flex items-start gap-2 md:gap-3">
      <span className="w-1.5 md:w-2 h-1.5 md:h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
      {text}
      {index !== length - 1 && separator}
      {index === length - 1 && separator}
    </li>
  );
};
