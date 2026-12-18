import Link from "next/link";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import styles from "./WhyChooseUs.module.css";

const reasons = [
  { number: "01", title: "One brief, many disciplines", copy: "Carpentry, decorative fabrication and floral styling can work together so every part of the setting feels connected." },
  { number: "02", title: "Made around your idea", copy: "Custom dimensions, finishes, event themes and floral colours begin with your needs and your vision." },
  { number: "03", title: "Craft you can see", copy: "Carefully shaped forms, considered materials and a finish that suits the space or occasion." },
  { number: "04", title: "A complete visual story", copy: "Furniture, backdrops, interiors and flowers are considered together for a cohesive final experience." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className={styles.section}>
      <div className={styles.bar}>Designed with intention <FiStar aria-hidden="true" /> Made with care <FiStar aria-hidden="true" /> Styled for your story</div>
      <div className={`container ${styles.content}`}>
        <div className={styles.heading}>
          <div><p className="eyebrow">The Al Amwaj approach</p><h2 className="section-title">Why Choose <span>Us</span></h2></div>
          <div><p className="section-copy">Thoughtful craft for the places you use and the moments you remember. We bring making and styling together, from the first idea to the final detail.</p><Link href="/#contact" className="button-outline">Start your project <FiArrowUpRight aria-hidden="true" /></Link></div>
        </div>
        <div className={styles.grid}>
          {reasons.map((reason) => <article key={reason.number}><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.copy}</p></article>)}
        </div>
      </div>
    </section>
  );
}
