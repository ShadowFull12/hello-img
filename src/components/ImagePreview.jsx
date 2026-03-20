import { motion } from "framer-motion";
import { Image as ImageIcon, FileText, HardDrive, X } from "lucide-react";

export default function ImagePreview({ imageUrl, fileName, fileSize, exifData, onRemove }) {
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  return (
    <motion.div
      className="glass-card image-preview-card"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="image-preview-header">
        <h3>
          <ImageIcon size={18} style={{ verticalAlign: "middle", marginRight: 8 }} />
          Preview
        </h3>
        <button className="remove-image-btn" onClick={onRemove}>
          <X size={12} style={{ marginRight: 4 }} /> Remove
        </button>
      </div>

      <motion.div
        className="image-preview-container"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <img src={imageUrl} alt={fileName} />
      </motion.div>

      <div className="image-info">
        <span className="image-info-tag">
          <FileText size={12} />
          {fileName}
        </span>
        <span className="image-info-tag">
          <HardDrive size={12} />
          {formatFileSize(fileSize)}
        </span>
        {exifData && exifData["0th"] && exifData["0th"][272] && (
          <span className="image-info-tag">
            📷 {exifData["0th"][272]}
          </span>
        )}
      </div>
    </motion.div>
  );
}
