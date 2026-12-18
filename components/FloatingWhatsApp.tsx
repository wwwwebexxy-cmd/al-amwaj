import { FaWhatsapp } from "react-icons/fa";
import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  return <a className={styles.button} href="https://maps.app.goo.gl/dezXsNfH3xBf7ASF6?g_st=iw" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp contact number pending; open Al Amwaj on Google Maps" title="WhatsApp number pending — open Google Maps"><FaWhatsapp aria-hidden="true" /></a>;
}
