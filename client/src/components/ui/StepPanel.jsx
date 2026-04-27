import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

void motion;

const StepPanel = ({
  title,
  stepNumber,
  isActive,
  isCompleted,
  onEdit,
  children,
  summary,
}) => {
  return (
    <div
      className={`rounded-md border transition-all duration-300 ${isActive ? "border-primary shadow-1" : "border-outline-variant"}`}
    >
      <div
        className={`flex items-center justify-between p-4 ${isCompleted && !isActive ? "bg-surface-container cursor-pointer" : "bg-surface"}`}
        onClick={isCompleted && !isActive ? onEdit : undefined}
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${isCompleted ? "bg-primary text-on-primary" : isActive ? "bg-primary text-on-primary" : "bg-surface-variant text-on-surface-variant"}`}
          >
            {isCompleted ? <Check size={16} /> : stepNumber}
          </div>
          <div>
            <h3
              className={`text-base font-semibold ${isActive || isCompleted ? "text-on-surface" : "text-on-surface-variant"}`}
            >
              {title}
            </h3>
            {isCompleted && !isActive && summary && (
              <p className="text-sm text-on-surface-variant mt-0.5">
                {summary}
              </p>
            )}
          </div>
        </div>
        {isCompleted && !isActive && (
          <button className="text-sm font-semibold text-primary hover:underline">
            Edit
          </button>
        )}
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 border-t border-outline-variant bg-surface">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StepPanel;
