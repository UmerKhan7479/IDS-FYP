import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, Check } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { CameraSettings } from "../components/settings/CameraSettings";
import { ThresholdSettings } from "../components/settings/ThresholdSettings";
import { AlertRoutingSettings } from "../components/settings/AlertRoutingSettings";
import { pageTransition, cardEntrance, springs } from "../lib/motion";

export default function SystemConfiguration() {
  const [tab,   setTab]   = useState("cameras");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <motion.div
      className="max-w-4xl flex flex-col gap-5"
      variants={pageTransition}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <div className="flex items-center justify-between">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="cameras">Cameras</TabsTrigger>
            <TabsTrigger value="thresholds">AI thresholds</TabsTrigger>
            <TabsTrigger value="routing">Alert routing</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 4 }}
                transition={springs.snappy}
                className="text-xs text-green-400 flex items-center gap-1"
              >
                <Check size={13} /> Saved
              </motion.span>
            )}
          </AnimatePresence>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={springs.snappy}>
            <Button variant="primary" size="sm" onClick={handleSave}>
              <Save size={14} /> Save changes
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Tab content transitions */}
      <Tabs value={tab} onValueChange={setTab}>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
          >
            <TabsContent value="cameras"><CameraSettings /></TabsContent>
            <TabsContent value="thresholds"><ThresholdSettings /></TabsContent>
            <TabsContent value="routing"><AlertRoutingSettings /></TabsContent>
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
