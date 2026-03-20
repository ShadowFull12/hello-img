import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save, Trash2, Camera, MapPin, Settings, Info } from "lucide-react";
import { getReadableExif, formatExifValue, isDateTag } from "../utils/exifUtils";

const IFD_CONFIG = {
  "0th": { label: "Image (IFD0)", icon: Camera, color: "#7c3aed" },
  Exif: { label: "EXIF Data", icon: Settings, color: "#a855f7" },
  GPS: { label: "GPS Data", icon: MapPin, color: "#10b981" },
};

export default function MetadataEditor({ exifData, onUpdateField, onRemoveField, onClose }) {
  const [readableData, setReadableData] = useState({});
  const [editingField, setEditingField] = useState(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    if (exifData) {
      setReadableData(getReadableExif(exifData));
    }
  }, [exifData]);

  const handleEdit = (ifd, tag, currentValue) => {
    setEditingField(`${ifd}-${tag}`);
    setEditValue(typeof currentValue === "string" ? currentValue : formatExifValue(currentValue));
  };

  const handleSave = (ifd, tag) => {
    onUpdateField(ifd, parseInt(tag), editValue);
    setEditingField(null);
    setEditValue("");
  };

  const handleDelete = (ifd, tag) => {
    onRemoveField(ifd, parseInt(tag));
    setEditingField(null);
  };

  const handleKeyDown = (e, ifd, tag) => {
    if (e.key === "Enter") {
      handleSave(ifd, tag);
    } else if (e.key === "Escape") {
      setEditingField(null);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="metadata-editor-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          className="metadata-editor-panel"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <div className="metadata-editor-header">
            <h2>
              <Settings size={22} style={{ verticalAlign: "middle", marginRight: 8 }} />
              Edit Metadata
            </h2>
            <button className="close-btn" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>
          </div>

          <div style={{ 
            padding: "12px 16px", 
            background: "rgba(124, 58, 237, 0.08)", 
            borderRadius: "var(--radius-md)", 
            marginBottom: "var(--space-6)",
            fontSize: "var(--font-size-sm)",
            color: "var(--text-secondary)",
            display: "flex",
            gap: "8px",
            alignItems: "flex-start"
          }}>
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Click any field value to edit. Press Enter to save or Escape to cancel. Changes are applied to the image when you download.</span>
          </div>

          {Object.keys(readableData).length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <p>No EXIF metadata found in this image.</p>
              <p style={{ fontSize: "var(--font-size-xs)", marginTop: 8 }}>
                Date fields will still be added when you apply a date.
              </p>
            </div>
          ) : (
            Object.entries(readableData).map(([ifd, fields]) => {
              const config = IFD_CONFIG[ifd] || { label: ifd, icon: Settings, color: "#7c3aed" };
              const Icon = config.icon;

              return (
                <motion.div
                  key={ifd}
                  className="metadata-group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="metadata-group-title" style={{ color: config.color }}>
                    <Icon size={14} />
                    {config.label}
                  </div>

                  {Object.entries(fields).map(([tag, info]) => {
                    const fieldKey = `${ifd}-${tag}`;
                    const isEditing = editingField === fieldKey;
                    const isDate = isDateTag(ifd, tag);

                    return (
                      <motion.div
                        key={fieldKey}
                        className="metadata-field"
                        layout
                        style={isDate ? { borderLeft: "3px solid var(--accent-primary)" } : {}}
                      >
                        <div className="metadata-field-header">
                          <span className="metadata-field-name">
                            {info.name}
                            {isDate && (
                              <span style={{
                                marginLeft: 6,
                                fontSize: "10px",
                                color: "var(--accent-secondary)",
                                fontWeight: 400
                              }}>
                                📅 Date Field
                              </span>
                            )}
                          </span>
                          <span className="metadata-field-tag">Tag {tag}</span>
                        </div>

                        {isEditing ? (
                          <div>
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => handleKeyDown(e, ifd, tag)}
                              autoFocus
                              placeholder="Enter new value..."
                            />
                            <div className="metadata-field-actions">
                              <button
                                className="field-action-btn save"
                                onClick={() => handleSave(ifd, tag)}
                                title="Save"
                              >
                                <Save size={12} /> Save
                              </button>
                              <button
                                className="field-action-btn"
                                onClick={() => handleDelete(ifd, tag)}
                                title="Delete field"
                              >
                                <Trash2 size={12} /> Delete
                              </button>
                              <button
                                className="field-action-btn"
                                onClick={() => setEditingField(null)}
                                title="Cancel"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div
                            style={{
                              fontSize: "var(--font-size-sm)",
                              color: "var(--text-primary)",
                              cursor: "pointer",
                              padding: "4px 8px",
                              borderRadius: "var(--radius-sm)",
                              transition: "background 150ms",
                              wordBreak: "break-all",
                            }}
                            onClick={() => handleEdit(ifd, tag, info.value)}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "var(--bg-tertiary)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                            }}
                            title="Click to edit"
                          >
                            {info.displayValue || "(empty)"}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              );
            })
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
