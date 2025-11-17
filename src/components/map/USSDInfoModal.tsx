import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

interface USSDInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const USSDInfoModal = ({ isOpen, onClose }: USSDInfoModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4"
          >
            <div
              className="w-full sm:w-[90vw] md:w-[85vw] lg:w-[600px] max-h-[90vh] bg-background border border-border shadow-2xl rounded-xl overflow-hidden flex flex-col pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  <Phone className="w-6 h-6 text-primary" />
                  Government Initiatives via USSD
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="h-8 w-8 rounded-full"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-scroll min-h-0 scrollbar-thin scrollbar-thumb-primary scrollbar-track-transparent space-y-6">
                {/* USSD Code Section */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 dark:from-blue-950/30 dark:to-blue-950/10 p-4 sm:p-5 rounded-lg border border-blue-200 dark:border-blue-900/50">
                  <div className="flex items-center gap-3 mb-3">
                    <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-lg text-blue-900 dark:text-blue-100">
                      USSD Code
                    </h3>
                  </div>
                  <div className="bg-white dark:bg-slate-950 p-4 rounded-lg border-2 border-blue-300 dark:border-blue-800">
                    <p className="text-2xl sm:text-3xl font-bold text-center text-blue-600 dark:text-blue-400 font-mono tracking-widest">
                      *256#
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-3">
                    Dial this code on any phone to access government initiatives for your area.
                  </p>
                </div>

                {/* How to Use Section */}
                <div className="bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-950/30 dark:to-green-950/10 p-4 sm:p-5 rounded-lg border border-green-200 dark:border-green-900/50">
                  <h3 className="font-semibold text-lg text-green-900 dark:text-green-100 mb-4">
                    How to Use
                  </h3>
                  <ol className="space-y-3">
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-green-600 text-white text-sm font-semibold flex-shrink-0">
                        1
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">
                        Open your phone's dial pad
                      </p>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-green-600 text-white text-sm font-semibold flex-shrink-0">
                        2
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">
                        Type <span className="font-mono font-bold">*256#</span>
                      </p>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-green-600 text-white text-sm font-semibold flex-shrink-0">
                        3
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">
                        Press Call or Send
                      </p>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-green-600 text-white text-sm font-semibold flex-shrink-0">
                        4
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">
                        Follow the menu to view government initiatives in your area
                      </p>
                    </li>
                  </ol>
                </div>

                {/* SMS Section */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 dark:from-purple-950/30 dark:to-purple-950/10 p-4 sm:p-5 rounded-lg border border-purple-200 dark:border-purple-900/50">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-semibold text-lg text-purple-900 dark:text-purple-100">
                      SMS Option
                    </h3>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">
                    Alternatively, you can send SMS to <span className="font-mono font-bold">256</span> with your district name to receive information about government initiatives in your area.
                  </p>
                </div>

                {/* Benefits Section */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-50/50 dark:from-orange-950/30 dark:to-orange-950/10 p-4 sm:p-5 rounded-lg border border-orange-200 dark:border-orange-900/50">
                  <h3 className="font-semibold text-lg text-orange-900 dark:text-orange-100 mb-4">
                    Benefits
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex gap-2 text-slate-700 dark:text-slate-300">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">✓</span>
                      <span>Works on all phones (no smartphone needed)</span>
                    </li>
                    <li className="flex gap-2 text-slate-700 dark:text-slate-300">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">✓</span>
                      <span>Free or minimal data charges</span>
                    </li>
                    <li className="flex gap-2 text-slate-700 dark:text-slate-300">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">✓</span>
                      <span>Get updates about projects in your area</span>
                    </li>
                    <li className="flex gap-2 text-slate-700 dark:text-slate-300">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">✓</span>
                      <span>Simple and easy to use</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-border p-4 sm:p-6 bg-slate-50 dark:bg-slate-950">
                <Button
                  onClick={onClose}
                  className="w-full"
                  variant="default"
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default USSDInfoModal;
