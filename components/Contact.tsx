import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Contact.module.css";

const mapsUrl = "https://maps.app.goo.gl/dezXsNfH3xBf7ASF6?g_st=iw";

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
          <iframe title="Map search for Al Amwaj Carpentry in Dubai" src="https://maps.google.com/maps?q=Al%20Amwaj%20Carpentry%20Dubai&z=13&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open exact location in Google Maps <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
