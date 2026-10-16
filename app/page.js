// app/page.js
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TrainStage from "@/components/TrainStage";
import RingBinderNotebook from "@/components/RingBinderNotebook";

export default function Home() {
  const [currentView, setCurrentView] = useState("train"); // "train" | "notebook"
  const [selectedTab, setSelectedTab] = useState("about"); // "about" | "projects" | "skills" | "contact"

  const handleOpenNotebook = (tabId = "about") => {
    setSelectedTab(tabId);
    setCurrentView("notebook");
  };

  const handleCloseNotebook = () => {
    setCurrentView("train");
  };

  return (
    <main className="min-h-screen desk-grid text-[#1C1917] selection:bg-[#8F1D1D] selection:text-[#FAF6EE] relative overflow-x-hidden flex flex-col justify-start items-center pt-1.5 sm:pt-2.5 pb-3">
      <AnimatePresence mode="wait">
        {currentView === "train" ? (
          <motion.div
            key="train-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center"
          >
            <TrainStage onOpenNotebook={handleOpenNotebook} />
          </motion.div>
        ) : (
          <motion.div
            key="notebook-stage"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center"
          >
            <RingBinderNotebook
              initialTab={selectedTab}
              onClose={handleCloseNotebook}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}