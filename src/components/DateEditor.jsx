import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ChevronRight, Check, Pencil } from "lucide-react";
import { formatExifValue } from "../utils/exifUtils";
import piexif from "piexifjs";

const DATE_FIELDS = [
  { ifd: "0th", tag: piexif.ImageIFD.DateTime, label: "Date/Time" },
  { ifd: "Exif", tag: piexif.ExifIFD.DateTimeOriginal, label: "Date/Time Original" },
  { ifd: "Exif", tag: piexif.ExifIFD.DateTimeDigitized, label: "Date/Time Digitized" },
  { ifd: "GPS", tag: piexif.GPSIFD.GPSDateStamp, label: "GPS Date Stamp" },
];

export default function DateEditor({ exifData, onApplyDate, onOpenMetadata }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [applied, setApplied] = useState(false);

  // Pre-fill with existing date if available
  useEffect(() => {
    if (exifData && exifData["Exif"] && exifData["Exif"][piexif.ExifIFD.DateTimeOriginal]) {
      const existing = exifData["Exif"][piexif.ExifIFD.DateTimeOriginal];
      // Convert "YYYY:MM:DD HH:MM:SS" to "YYYY-MM-DDTHH:MM:SS"
      if (typeof existing === "string") {
        const formatted = existing
          .replace(/^(\d{4}):(\d{2}):(\d{2})/, "$1-$2-$3")
          .replace(" ", "T");
        setSelectedDate(formatted);
      }
    }
  }, [exifData]);

  const handleApply = () => {
    if (!selectedDate) return;
    onApplyDate(selectedDate);
    setApplied(true);
    setTimeout(() => setApplied(false), 2000);
  };

  const getCurrentValue = (ifd, tag) => {
    if (!exifData || !exifData[ifd]) return "Not set";
    const val = exifData[ifd][tag];
    if (val === undefined || val === null) return "Not set";
    return formatExifValue(val);
  };

  return (
    <motion.div
      className="glass-card date-editor-card"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3>
        <Calendar size={18} style={{ verticalAlign: "middle", marginRight: 8 }} />
        Change Date
      </h3>
      <p>Select a new date and time. All date-related metadata fields will be updated.</p>

      <div className="date-input-group">
        <label htmlFor="date-picker">
          <Clock size={14} style={{ verticalAlign: "middle", marginRight: 4 }} />
          New Date & Time
        </label>
        <input
          id="date-picker"
          type="datetime-local"
          className="date-input"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value);
            setApplied(false);
          }}
        />
      </div>

      <div className="date-tags-affected">
        <h4>Fields that will be updated:</h4>
        {DATE_FIELDS.map((field) => (
          <motion.div
            key={`${field.ifd}-${field.tag}`}
            className="date-tag-item"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="tag-dot" />
            <span>{field.label}</span>
            <span className="tag-current">{getCurrentValue(field.ifd, field.tag)}</span>
          </motion.div>
        ))}
      </div>

      <div className="editor-actions">
        <motion.button
          className={`btn ${applied ? "btn-success" : "btn-primary"} btn-lg`}
          onClick={handleApply}
          disabled={!selectedDate}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{ opacity: selectedDate ? 1 : 0.5 }}
        >
          {applied ? (
            <>
              <Check size={18} /> Applied!
            </>
          ) : (
            <>
              <Calendar size={18} /> Apply Date to All Fields
            </>
          )}
        </motion.button>

        <motion.button
          className="btn btn-secondary btn-lg"
          onClick={onOpenMetadata}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Pencil size={16} /> Edit More Metadata
          <ChevronRight size={16} />
        </motion.button>
      </div>
    </motion.div>
  );
}
