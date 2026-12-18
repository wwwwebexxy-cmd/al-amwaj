import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.brand}>
          <Link href="/" aria-label="Al Amwaj Carpentry home"><Image src="/images/al-amwaj-logo.png" alt="Al Amwaj Carpentry" width={340} height={110} /></Link>
          <p>Custom carpentry, interiors, event décor and florals, thoughtfully made for spaces and celebrations.</p>
        </div>
        <div className={styles.links}><h2>Explore</h2><Link href="/#about">About</Link><Link href="/#services">Services</Link><Link href="/#work">Our Work</Link><Link href="/#why-choose-us">Why Choose Us</Link></div>
        <div className={styles.links}><h2>Connect</h2><Link href="/#contact">Contact</Link><a href="https://maps.app.goo.gl/dezXsNfH3xBf7ASF6?g_st=iw" target="_blank" rel="noopener noreferrer">Google Maps <FiArrowUpRight aria-hidden="true" /></a></div>
      </div>
      <div className={styles.bottom}><div className="container">© {new Date().getFullYear()} Al Amwaj Carpentry. Crafted with purpose.</div></div>
    </footer>
  );
}
