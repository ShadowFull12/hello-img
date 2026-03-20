import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ImageIcon, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.nav
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="navbar-inner">
          <motion.a
            href="#"
            className="navbar-logo"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="navbar-logo-icon">
              <ImageIcon size={18} color="white" />
            </div>
            <span>
              Hello <span className="gradient-text">IMG!</span>
            </span>
          </motion.a>

          <ul className="navbar-menu">
            <li>
              <a href="#upload">Upload</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="https://github.com/ShadowFull12" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>

          <button
            className={`hamburger ${mobileOpen ? "open" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu open"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <a href="#upload" onClick={() => setMobileOpen(false)}>
              Upload
            </a>
            <a href="#features" onClick={() => setMobileOpen(false)}>
              Features
            </a>
            <a
              href="https://github.com/ShadowFull12"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              GitHub
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
