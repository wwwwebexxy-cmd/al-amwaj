import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.visual}>
          <div className={styles.mainImage}><Image src="/images/about-workshop.webp" alt="Concept image of hands crafting a curved wood display counter" width={900} height={1200} sizes="(max-width: 850px) 100vw, 45vw" loading="eager" /></div>
          <div className={styles.detailImage}><Image src="/images/about-florals.webp" alt="Concept image of a florist arranging ivory and red flowers" fill sizes="(max-width: 850px) 40vw, 20vw" /></div>
          <span className={styles.imageNote}>From workshop to occasion</span>
        </div>
        <div className={styles.content}>
          <p className="eyebrow">About Al Amwaj</p>
          <h2 className="section-title">One vision.<br /><span>Many ways to make it real.</span></h2>
          <p className="section-copy">We bring together custom carpentry, interior detailing, decorative fabrication and floral styling. The result is a space or celebration that feels considered from every angle.</p>
          <p className="section-copy">Whether you need a single bespoke piece, a wedding backdrop, a bouquet or a complete interior concept, we shape each detail around your brief.</p>
          <div className={styles.capabilities}><span>Made to measure</span><span>Designed for the moment</span><span>Finished with care</span></div>
          <Link href="/#why-choose-us" className="button-primary">Why choose us <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
