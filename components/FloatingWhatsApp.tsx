import { FaWhatsapp } from "react-icons/fa";
import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  return <a className={styles.button} href="https://wa.me/971507408766" target="_blank" rel="noopener noreferrer" aria-label="Chat with Al Amwaj on WhatsApp at +971 50 740 8766" title="WhatsApp: +971 50 740 8766"><FaWhatsapp aria-hidden="true" /></a>;
}
