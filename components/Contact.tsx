import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Contact.module.css";

const mapsUrl = "https://www.google.com/maps?q=25.0803553,56.2951134";
const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.635063415576!2d56.295113400000005!3d25.080355299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef4ff0021ee134b%3A0x961313ea8ee3113a!2sAL%20AMWAJ%20CARPENTRY%20AND%20GIFTS!5e0!3m2!1sen!2sin!4v1797602690714!5m2!1sen!2sin";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.content}>
          <p className="eyebrow">Start a conversation</p>
          <h2 className="section-title">Tell us what you<br /><span>have in mind.</span></h2>
          <p className="section-copy">A custom piece, an interior detail or a celebration to remember — share the idea and let&apos;s shape the next step together.</p>
          <div className={styles.contactOptions}>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer"><FaMapMarkerAlt aria-hidden="true" /><span><strong>Find us on Google Maps</strong><small>Open the business location <FiArrowUpRight aria-hidden="true" /></small></span></a>
            <a href="https://wa.me/971507408766" target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /><span><strong>WhatsApp us</strong><small>+971 50 740 8766 <FiArrowUpRight aria-hidden="true" /></small></span></a>
          </div>
        </div>
        <div className={styles.map}>
          <iframe title="AL AMWAJ CARPENTRY AND GIFTS location" src={mapEmbedUrl} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open exact location in Google Maps <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
