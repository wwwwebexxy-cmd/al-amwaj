import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.visual}>
          <div className={styles.mainImage}><Image src="/images/work-carpentry-workshop.jpeg" alt="Custom forms being crafted in the workshop" width={900} height={1600} sizes="(max-width: 850px) 100vw, 45vw" loading="eager" /></div>
          <div className={styles.detailImage}><Image src="/images/work-floral-installation.jpeg" alt="Floral installation made for an event" fill sizes="(max-width: 850px) 40vw, 20vw" /></div>
          <span className={styles.imageNote}>From workshop to occasion</span>
        </div>
        <div className={styles.content}>
          <p className="eyebrow">About Al Amwaj</p>
          <h2 className="section-title">One vision.<br /><span>Many ways to make it real.</span></h2>
          <p className="section-copy">We bring together custom carpentry, interior detailing, decorative fabrication and floral styling. The result is a space or celebration that feels considered from every angle.</p>
          <p className="section-copy">Whether you need a single bespoke piece, a wedding backdrop, a bouquet or a complete interior concept, we shape each detail around your brief.</p>
          <div className={styles.capabilities}><span>Made to measure</span><span>Designed for the moment</span><span>Finished with care</span></div>
          <Link href="/why-choose-us" className="button-primary">Why choose us <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
