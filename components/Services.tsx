import Image from "next/image";
import styles from "./Services.module.css";

const services = [
  { title: "Custom Carpentry", number: "01", image: "/images/service-carpentry.webp", alt: "Concept image of a custom woodwork piece in a workshop", description: "Bespoke woodwork, furniture, display units and detailed joinery made for your space." },
  { title: "Interior Fit-Out", number: "02", image: "/images/service-interiors.webp", alt: "Concept image of a fitted boutique interior", description: "Purposeful interior elements, counters, feature walls and practical finishes." },
  { title: "Wedding & Event Décor", number: "03", image: "/images/service-events.webp", alt: "Concept image of an elegant wedding stage", description: "Arches, stages, backdrops and decorative settings made to frame a special day." },
  { title: "Bouquets & Florals", number: "04", image: "/images/service-florals.webp", alt: "Concept image of a red and ivory flower bouquet", description: "Hand-styled bouquets and floral accents for gifts, gatherings and celebrations." },
  { title: "Signs & Display Pieces", number: "05", image: "/images/service-signage.webp", alt: "Concept image of an illuminated bespoke display piece", description: "Eye-catching signage, acrylic features and display pieces with a distinctive finish." },
  { title: "Custom Event Furniture", number: "06", image: "/images/service-event-furniture.webp", alt: "Concept image of custom event carts, tables and plinths", description: "Carts, plinths, tables and event furniture designed around your concept." },
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.heading}>
          <div><p className="eyebrow">What we do</p><h2 className="section-title">Services shaped<br />around your idea.</h2></div>
          <p className="section-copy">From a crafted interior detail to a full celebration setting, our services combine making, design and decoration.</p>
        </div>
        <div className={styles.grid}>
          {services.map(service => <article className={styles.card} key={service.number}>
            <div className={styles.image}><Image src={service.image} alt={service.alt} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>
            <div className={styles.cardContent}><span className={styles.number}>{service.number} / SERVICE</span><h3>{service.title}</h3><p>{service.description}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
