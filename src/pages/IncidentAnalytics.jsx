import React from "react";
import { motion } from "framer-motion";
import { IncidentTable } from "../components/incidents/IncidentTable";
import { pageTransition } from "../lib/motion";

export default function IncidentAnalytics() {
  return (
    <motion.div
      className="max-w-7xl"
      variants={pageTransition}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <IncidentTable />
    </motion.div>
  );
}
