import { motion, AnimatePresence } from "framer-motion";

export const Toast = ({ show, message, type }) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`fixed top-5 right-5 px-5 py-3 rounded-lg shadow-md text-white font-semibold z-50
          ${type === "success" ? "bg-green-500" : "bg-red-500"}`}
      >
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);
