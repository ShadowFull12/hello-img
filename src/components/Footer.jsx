import { motion } from "framer-motion";
import { Heart, ImageIcon } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <p>
        <ImageIcon size={14} style={{ verticalAlign: "middle", marginRight: 4 }} />
        <strong>Hello IMG!</strong> — Edit your image metadata, all in the browser.
      </p>
      <p style={{ marginTop: 4 }}>
        Made with <Heart size={12} style={{ verticalAlign: "middle", color: "var(--error)" }} /> •
        No uploads, no servers, 100% client-side.
      </p>
    </motion.footer>
  );
}
