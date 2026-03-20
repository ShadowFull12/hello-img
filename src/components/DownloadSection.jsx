import { motion } from "framer-motion";
import { Download, RotateCcw, CheckCircle } from "lucide-react";

export default function DownloadSection({ onDownload, onReset, hasChanges }) {
  return (
    <motion.div
      className="download-section"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3>
        {hasChanges ? (
          <>
            <CheckCircle
              size={24}
              style={{ verticalAlign: "middle", marginRight: 8, color: "var(--success)" }}
            />
            Ready to Download
          </>
        ) : (
          "Download Your Image"
        )}
      </h3>
      <p>
        {hasChanges
          ? "Your metadata changes have been applied. Download the modified image."
          : "Apply your changes, then download the image with updated metadata."}
      </p>
      <div className="download-actions">
        <motion.button
          className="btn btn-primary btn-lg"
          onClick={onDownload}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Download size={18} />
          Download Modified Image
        </motion.button>
        <motion.button
          className="btn btn-secondary btn-lg"
          onClick={onReset}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <RotateCcw size={16} />
          Start Over
        </motion.button>
      </div>
    </motion.div>
  );
}
