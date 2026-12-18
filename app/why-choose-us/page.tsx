import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "Discover how Al Amwaj Carpentry brings together bespoke carpentry, interior detailing, event décor and floral styling.",
};

const reasons = [
  { number: "01", title: "One brief, many disciplines", copy: "Carpentry, decorative fabrication and floral styling can work together to make every part of the setting feel connected." },
  { number: "02", title: "Made around your idea", copy: "From custom dimensions and finishes to event themes and floral colours, the work starts with what you need." },
  { number: "03", title: "Craft you can see", copy: "The details matter: carefully shaped forms, thoughtful materials and a finish that suits the space or occasion." },
  { number: "04", title: "A complete visual story", copy: "We consider how furniture, backdrops, interiors and flowers sit together, so the final experience feels cohesive." },
];

export default function WhyChooseUsPage() {
  return <main className={styles.main}>
    <section className={styles.hero}>
      <div className="container">
        <p className={styles.kicker}>The Al Amwaj approach</p>
        <h1>Why Choose <em>Us</em></h1>
        <p>Thoughtful craft for the places you use and the moments you remember.</p>
      </div>
    </section>
    <div className={styles.bar}>Designed with intention <span>✦</span> Made with care <span>✦</span> Styled for your story</div>
    <section className={styles.intro}>
      <div className={`container ${styles.introGrid}`}>
        <div><p className="eyebrow">Our difference</p><h2 className="section-title">The right details make the whole experience.</h2><p className="section-copy">We work across making and styling, allowing a custom piece, a room or an event setting to feel considered as one. Each project begins with your vision and takes shape through practical craft and creative detail.</p></div>
        <div className={styles.introImage}><Image src="/images/work-cutout-panel.jpeg" alt="Decorative custom panel crafted in the workshop" fill sizes="(max-width: 800px) 100vw, 45vw" loading="eager" /></div>
      </div>
    </section>
    <section className={styles.reasons}>
      <div className="container">
        <p className="eyebrow">Why work with us</p>
        <div className={styles.grid}>{reasons.map(reason => <article key={reason.number}><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.copy}</p></article>)}</div>
      </div>
    </section>
    <section className={styles.visualBand}><div className={styles.photo}><Image src="/images/work-floral-event.jpeg" alt="Blue and white floral decoration at an event" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className={styles.photo}><Image src="/images/work-arched-cabinet.jpeg" alt="Arched wooden display cabinet in the workshop" fill sizes="(max-width: 800px) 100vw, 50vw" /></div></section>
    <section className={styles.cta}><div className="container"><p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s make it yours.</h2><Link href="/#contact" className="button-primary">Get in touch <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
