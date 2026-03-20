import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { saveAs } from "file-saver";

import Navbar from "./components/Navbar";
import ImageUploader from "./components/ImageUploader";
import ImagePreview from "./components/ImagePreview";
import DateEditor from "./components/DateEditor";
import MetadataEditor from "./components/MetadataEditor";
import DownloadSection from "./components/DownloadSection";
import Footer from "./components/Footer";

import {
  readFileAsDataUrl,
  readExif,
  updateAllDates,
  updateField,
  removeField,
  writeExif,
  dataUrlToBlob,
} from "./utils/exifUtils";

function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle size={16} />,
    error: <XCircle size={16} />,
    warning: <AlertTriangle size={16} />,
  };

  return (
    <AnimatePresence>
      <motion.div
        className={`toast toast-${toast.type}`}
        initial={{ opacity: 0, y: 20, x: 20 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        {icons[toast.type]}
        {toast.message}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  // Image state
  const [imageFile, setImageFile] = useState(null);
  const [imageDataUrl, setImageDataUrl] = useState(null);
  const [exifData, setExifData] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);

  // UI state
  const [metadataEditorOpen, setMetadataEditorOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  // Handle image upload
  const handleImageLoad = useCallback(async (file, _, error) => {
    if (error) {
      showToast("error", error);
      return;
    }
    if (!file) return;

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImageDataUrl(dataUrl);
      setImageFile(file);

      const exif = readExif(dataUrl);
      setExifData(exif);
      setHasChanges(false);

      if (!exif || (Object.keys(exif["0th"] || {}).length === 0 && Object.keys(exif["Exif"] || {}).length === 0)) {
        showToast("warning", "No EXIF data found. Date fields will be created when you apply a date.");
      } else {
        showToast("success", "Image loaded! EXIF data detected.");
      }
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to read image file.");
    }
  }, []);

  // Apply date to all date fields
  const handleApplyDate = useCallback(
    (dateStr) => {
      if (!exifData || !imageDataUrl) return;

      const updatedExif = updateAllDates({ ...exifData }, dateStr);
      setExifData({ ...updatedExif });
      setHasChanges(true);
      showToast("success", "Date applied to all metadata fields!");
    },
    [exifData, imageDataUrl]
  );

  // Update a single metadata field
  const handleUpdateField = useCallback(
    (ifd, tag, value) => {
      if (!exifData) return;
      const updatedExif = updateField({ ...exifData }, ifd, tag, value);
      setExifData({ ...updatedExif });
      setHasChanges(true);
      showToast("success", "Field updated.");
    },
    [exifData]
  );

  // Remove a metadata field
  const handleRemoveField = useCallback(
    (ifd, tag) => {
      if (!exifData) return;
      const updatedExif = removeField({ ...exifData }, ifd, tag);
      setExifData({ ...updatedExif });
      setHasChanges(true);
      showToast("success", "Field removed.");
    },
    [exifData]
  );

  // Download modified image
  const handleDownload = useCallback(() => {
    if (!imageDataUrl || !exifData) return;

    try {
      const newDataUrl = writeExif(imageDataUrl, exifData);
      const blob = dataUrlToBlob(newDataUrl);
      const fileName = imageFile
        ? `hello-img_${imageFile.name}`
        : "hello-img_modified.jpg";
      saveAs(blob, fileName);
      showToast("success", "Image downloaded with updated metadata!");
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to write metadata. Try a different image.");
    }
  }, [imageDataUrl, exifData, imageFile]);

  // Reset everything
  const handleReset = useCallback(() => {
    setImageFile(null);
    setImageDataUrl(null);
    setExifData(null);
    setHasChanges(false);
    setMetadataEditorOpen(false);
    showToast("success", "Ready for a new image!");
  }, []);

  return (
    <>
      <Navbar />

      <main className="main-content">
        {/* Hero section shown when no image loaded */}
        {!imageDataUrl && (
          <motion.section
            className="hero-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Hello <span className="gradient-text">IMG!</span>
            </h1>
            <p className="hero-subtitle">
              Edit your image metadata in seconds. Change dates, modify EXIF data,
              and download — all right in your browser. No uploads, no servers,
              100% private.
            </p>
          </motion.section>
        )}

        {/* Upload zone */}
        {!imageDataUrl && <ImageUploader onImageLoad={handleImageLoad} />}

        {/* Features section when no image */}
        {!imageDataUrl && (
          <motion.section
            id="features"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "var(--space-6)",
              marginTop: "var(--space-12)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {[
              {
                emoji: "📅",
                title: "Change Dates",
                desc: "Update all date-related metadata with a single click.",
              },
              {
                emoji: "🔧",
                title: "Edit All Metadata",
                desc: "Full access to every EXIF field — camera info, GPS, and more.",
              },
              {
                emoji: "🔒",
                title: "100% Private",
                desc: "Everything happens in your browser. No image ever leaves your device.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="glass-card"
                style={{ padding: "var(--space-6)", textAlign: "center" }}
                whileHover={{ y: -5, borderColor: "var(--border-glass-hover)" }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ fontSize: 40, marginBottom: "var(--space-3)" }}>
                  {feature.emoji}
                </div>
                <h3
                  style={{
                    fontSize: "var(--font-size-lg)",
                    fontWeight: 700,
                    marginBottom: "var(--space-2)",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "var(--font-size-sm)",
                  }}
                >
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.section>
        )}

        {/* Editor section */}
        <AnimatePresence mode="wait">
          {imageDataUrl && (
            <motion.div
              key="editor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="editor-section">
                <ImagePreview
                  imageUrl={imageDataUrl}
                  fileName={imageFile?.name}
                  fileSize={imageFile?.size}
                  exifData={exifData}
                  onRemove={handleReset}
                />
                <DateEditor
                  exifData={exifData}
                  onApplyDate={handleApplyDate}
                  onOpenMetadata={() => setMetadataEditorOpen(true)}
                />
              </div>

              <DownloadSection
                onDownload={handleDownload}
                onReset={handleReset}
                hasChanges={hasChanges}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Metadata Editor Slide-over */}
      <AnimatePresence>
        {metadataEditorOpen && (
          <MetadataEditor
            exifData={exifData}
            onUpdateField={handleUpdateField}
            onRemoveField={handleRemoveField}
            onClose={() => setMetadataEditorOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
