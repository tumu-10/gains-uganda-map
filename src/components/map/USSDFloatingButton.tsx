import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface USSDFloatingButtonProps {
  onClick: () => void;
}

const USSDFloatingButton = ({ onClick }: USSDFloatingButtonProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, type: "spring", damping: 20, stiffness: 300 }}
      className="fixed bottom-8 right-8 z-40"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Button
          onClick={onClick}
          className="rounded-full h-16 w-16 shadow-lg hover:shadow-xl transition-shadow group relative"
          size="icon"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute"
          >
            <Phone className="w-7 h-7" />
          </motion.div>

          {/* Pulse effect */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-primary opacity-20"
          />

          {/* Tooltip */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="absolute right-full mr-3 whitespace-nowrap px-3 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm rounded-lg font-medium pointer-events-none"
          >
            USSD Code *256#
          </motion.div>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default USSDFloatingButton;
