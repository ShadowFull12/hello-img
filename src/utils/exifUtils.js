import piexif from "piexifjs";

// Human-readable names for common EXIF tags
export const TAG_NAMES = {
  "0th": {
    [piexif.ImageIFD.Make]: "Camera Make",
    [piexif.ImageIFD.Model]: "Camera Model",
    [piexif.ImageIFD.Software]: "Software",
    [piexif.ImageIFD.DateTime]: "Date/Time",
    [piexif.ImageIFD.ImageDescription]: "Image Description",
    [piexif.ImageIFD.Artist]: "Artist",
    [piexif.ImageIFD.Copyright]: "Copyright",
    [piexif.ImageIFD.XResolution]: "X Resolution",
    [piexif.ImageIFD.YResolution]: "Y Resolution",
    [piexif.ImageIFD.Orientation]: "Orientation",
    [piexif.ImageIFD.ResolutionUnit]: "Resolution Unit",
    [piexif.ImageIFD.ImageWidth]: "Image Width",
    [piexif.ImageIFD.ImageLength]: "Image Height",
  },
  Exif: {
    [piexif.ExifIFD.DateTimeOriginal]: "Date/Time Original",
    [piexif.ExifIFD.DateTimeDigitized]: "Date/Time Digitized",
    [piexif.ExifIFD.ExposureTime]: "Exposure Time",
    [piexif.ExifIFD.FNumber]: "F-Number",
    [piexif.ExifIFD.ISOSpeedRatings]: "ISO Speed",
    [piexif.ExifIFD.FocalLength]: "Focal Length",
    [piexif.ExifIFD.Flash]: "Flash",
    [piexif.ExifIFD.ExposureProgram]: "Exposure Program",
    [piexif.ExifIFD.MeteringMode]: "Metering Mode",
    [piexif.ExifIFD.WhiteBalance]: "White Balance",
    [piexif.ExifIFD.ColorSpace]: "Color Space",
    [piexif.ExifIFD.PixelXDimension]: "Pixel Width",
    [piexif.ExifIFD.PixelYDimension]: "Pixel Height",
    [piexif.ExifIFD.ExposureBiasValue]: "Exposure Bias",
    [piexif.ExifIFD.MaxApertureValue]: "Max Aperture",
    [piexif.ExifIFD.LensMake]: "Lens Make",
    [piexif.ExifIFD.LensModel]: "Lens Model",
    [piexif.ExifIFD.SubSecTime]: "Sub-Sec Time",
    [piexif.ExifIFD.SubSecTimeOriginal]: "Sub-Sec Time Original",
    [piexif.ExifIFD.SubSecTimeDigitized]: "Sub-Sec Time Digitized",
    [piexif.ExifIFD.SceneType]: "Scene Type",
    [piexif.ExifIFD.ShutterSpeedValue]: "Shutter Speed",
    [piexif.ExifIFD.ApertureValue]: "Aperture Value",
    [piexif.ExifIFD.BrightnessValue]: "Brightness",
  },
  GPS: {
    [piexif.GPSIFD.GPSLatitude]: "GPS Latitude",
    [piexif.GPSIFD.GPSLatitudeRef]: "GPS Latitude Ref",
    [piexif.GPSIFD.GPSLongitude]: "GPS Longitude",
    [piexif.GPSIFD.GPSLongitudeRef]: "GPS Longitude Ref",
    [piexif.GPSIFD.GPSAltitude]: "GPS Altitude",
    [piexif.GPSIFD.GPSAltitudeRef]: "GPS Altitude Ref",
    [piexif.GPSIFD.GPSDateStamp]: "GPS Date Stamp",
    [piexif.GPSIFD.GPSTimeStamp]: "GPS Time Stamp",
    [piexif.GPSIFD.GPSSpeed]: "GPS Speed",
    [piexif.GPSIFD.GPSImgDirection]: "GPS Image Direction",
  },
};

// Date-related EXIF tags that should be updated when changing the date
const DATE_TAGS = {
  "0th": [piexif.ImageIFD.DateTime],
  Exif: [
    piexif.ExifIFD.DateTimeOriginal,
    piexif.ExifIFD.DateTimeDigitized,
  ],
  GPS: [piexif.GPSIFD.GPSDateStamp],
};

/**
 * Read a file as a data URL
 */
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Read EXIF data from a JPEG data URL
 */
export function readExif(dataUrl) {
  try {
    const exifObj = piexif.load(dataUrl);
    return exifObj;
  } catch (e) {
    console.error("Failed to read EXIF:", e);
    return null;
  }
}

/**
 * Format a Date object to EXIF date string "YYYY:MM:DD HH:MM:SS"
 */
function toExifDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const h = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return `${y}:${m}:${d} ${h}:${min}:${s}`;
}

/**
 * Format a Date object to GPS date string "YYYY:MM:DD"
 */
function toGpsDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}:${m}:${d}`;
}

/**
 * Update all date-related EXIF tags to a new date
 */
export function updateAllDates(exifObj, newDate) {
  const date = new Date(newDate);
  const exifDateStr = toExifDateString(date);
  const gpsDateStr = toGpsDateString(date);

  // Update 0th IFD date tags
  DATE_TAGS["0th"].forEach((tag) => {
    exifObj["0th"][tag] = exifDateStr;
  });

  // Update Exif IFD date tags
  DATE_TAGS["Exif"].forEach((tag) => {
    exifObj["Exif"][tag] = exifDateStr;
  });

  // Update GPS date stamp
  if (exifObj["GPS"] && Object.keys(exifObj["GPS"]).length > 0) {
    exifObj["GPS"][piexif.GPSIFD.GPSDateStamp] = gpsDateStr;

    // Update GPS time stamp
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    exifObj["GPS"][piexif.GPSIFD.GPSTimeStamp] = [
      [hours, 1],
      [minutes, 1],
      [seconds, 1],
    ];
  }

  return exifObj;
}

/**
 * Update a single EXIF field
 */
export function updateField(exifObj, ifd, tag, value) {
  if (!exifObj[ifd]) {
    exifObj[ifd] = {};
  }
  exifObj[ifd][tag] = value;
  return exifObj;
}

/**
 * Remove a single EXIF field
 */
export function removeField(exifObj, ifd, tag) {
  if (exifObj[ifd] && exifObj[ifd][tag] !== undefined) {
    delete exifObj[ifd][tag];
  }
  return exifObj;
}

/**
 * Write modified EXIF data back into the image and return a new data URL
 */
export function writeExif(imageDataUrl, exifObj) {
  try {
    const exifBytes = piexif.dump(exifObj);
    const newDataUrl = piexif.insert(exifBytes, imageDataUrl);
    return newDataUrl;
  } catch (e) {
    console.error("Failed to write EXIF:", e);
    return imageDataUrl;
  }
}

/**
 * Convert a data URL to a Blob
 */
export function dataUrlToBlob(dataUrl) {
  const arr = dataUrl.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

/**
 * Get a human-readable representation of an EXIF value
 */
export function formatExifValue(value) {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    // Handle rational numbers [numerator, denominator]
    if (value.length === 2 && typeof value[0] === "number" && typeof value[1] === "number") {
      if (value[1] === 1) return String(value[0]);
      return `${value[0]}/${value[1]}`;
    }
    // Handle array of rational numbers (e.g., GPS coordinates)
    if (value.length > 0 && Array.isArray(value[0])) {
      return value.map((v) => `${v[0]}/${v[1]}`).join(", ");
    }
    return value.join(", ");
  }
  return String(value);
}

/**
 * Get all human-readable EXIF data grouped by IFD
 */
export function getReadableExif(exifObj) {
  if (!exifObj) return {};

  const result = {};
  const ifds = ["0th", "Exif", "GPS"];

  ifds.forEach((ifd) => {
    if (!exifObj[ifd] || Object.keys(exifObj[ifd]).length === 0) return;

    result[ifd] = {};
    Object.keys(exifObj[ifd]).forEach((tag) => {
      const tagNum = parseInt(tag);
      const name = (TAG_NAMES[ifd] && TAG_NAMES[ifd][tagNum]) || `Tag ${tag}`;
      const value = exifObj[ifd][tag];
      result[ifd][tag] = {
        name,
        value,
        displayValue: formatExifValue(value),
        tagNum,
      };
    });
  });

  return result;
}

/**
 * Check if a tag is a date-related tag
 */
export function isDateTag(ifd, tag) {
  const tagNum = parseInt(tag);
  return DATE_TAGS[ifd] && DATE_TAGS[ifd].includes(tagNum);
}
