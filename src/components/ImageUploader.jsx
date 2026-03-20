import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon, AlertTriangle } from "lucide-react";

export default function ImageUploader({ onImageLoad }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (!file) return;

      // Check if JPEG
      const isJpeg =
        file.type === "image/jpeg" || file.type === "image/jpg";

      if (!isJpeg) {
        onImageLoad(null, null, "Only JPEG/JPG files are supported for EXIF metadata editing.");
        return;
      }

      onImageLoad(file);
    },
    [onImageLoad]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
    // Reset input so the same file can be re-uploaded
    e.target.value = "";
  };

  return (
    <motion.div
      id="upload"
      className={`upload-zone ${dragOver ? "drag-over" : ""}`}
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="upload-zone-content">
        <motion.div
          className="upload-icon"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Upload size={64} strokeWidth={1.5} />
        </motion.div>
        <p className="upload-text">
          Drop your image here or <span className="gradient-text">browse</span>
        </p>
        <p className="upload-subtext">
          Supports JPEG/JPG files with EXIF metadata
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,.jpeg,.jpg"
        className="upload-input"
        onChange={handleInputChange}
      />
    </motion.div>
  );
}
