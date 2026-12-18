import Image from "next/image";
import Link from "next/link";
import styles from "./StickyFeatures.module.css";

type WorkItem = { title: string; image: string; alt: string; kind?: string };

const work: WorkItem[] = [
  { title: "Floral installations", image: "/images/work-floral-installation.jpeg", alt: "Colourful floral arrangement at a venue" },
  { title: "Event floral styling", image: "/images/work-floral-event.jpeg", alt: "Event table decorated with blue and white florals" },
  { title: "Custom backdrops", image: "/images/work-graduation-display.jpeg", alt: "Cream graduation display with arched back panel" },
  { title: "Bespoke furniture", image: "/images/work-gold-tables.jpeg", alt: "Set of custom gold frame tables" },
  { title: "Decorative signs", image: "/images/work-neon-rove.jpeg", alt: "Custom illuminated Rove sign" },
  { title: "Crafted details", image: "/images/work-arched-cabinet.jpeg", alt: "Detailed arched display cabinet in the workshop" },
  { title: "Floral arrangements", image: "/images/work-floral-arrangement.jpeg", alt: "Tall mixed flower arrangement" },
  { title: "Event carts", image: "/images/work-yellow-cart.jpeg", alt: "Yellow custom event cart" },
  { title: "Acrylic displays", image: "/images/work-acrylic-stand.jpeg", alt: "Custom acrylic display stand in the workshop" },
  { title: "Display plinths", image: "/images/work-display-pedestals.jpeg", alt: "White display plinths under construction" },
  { title: "Glass details", image: "/images/work-glass-frame.jpeg", alt: "Curved glass and metal furniture frame" },
  { title: "Illuminated signs", image: "/images/work-neon-sign.jpeg", alt: "Custom illuminated Rove sign" },
  { title: "Music sign", image: "/images/work-neon-music.jpeg", alt: "Colourful illuminated music sign" },
  { title: "Marble furniture", image: "/images/work-marble-table.jpeg", alt: "Custom marble side table" },
  { title: "Decorative panels", image: "/images/work-cutout-panel.jpeg", alt: "Custom cutout decorative panel" },
  { title: "Branded displays", image: "/images/work-custom-sign.jpeg", alt: "Custom freestanding sign for a venue" },
  { title: "Floral displays", image: "/images/work-floral-display.jpeg", alt: "Tall floral display with blue and white flowers" },
  { title: "Workshop craft", image: "/images/work-carpentry-workshop.jpeg", alt: "Carpentry forms being made in the workshop" },
  { title: "Wedding stage", image: "/images/reference-01.jpeg", alt: "Reference image of a cream wedding stage with white flowers", kind: "Inspiration" },
  { title: "Floral photo wall", image: "/images/reference-02.jpeg", alt: "Reference image of a floral wall for wedding photography", kind: "Inspiration" },
  { title: "Floral gift box", image: "/images/reference-03.jpeg", alt: "Reference image of a floral gift box with acrylic display", kind: "Inspiration" },
  { title: "Bouquet presentation", image: "/images/reference-04.jpeg", alt: "Reference image of a white bouquet in a clear presentation case", kind: "Inspiration" },
  { title: "Gift wrapping station", image: "/images/reference-07.jpeg", alt: "Reference design for a gift wrapping counter", kind: "Inspiration" },
  { title: "Tabletop QR stand", image: "/images/reference-09.jpeg", alt: "Reference image of a custom tabletop QR sign", kind: "Inspiration" },
  { title: "Review display", image: "/images/reference-11.jpeg", alt: "Reference image of a metal review QR stand", kind: "Inspiration" },
  { title: "Curved reception desk", image: "/images/reference-12.jpeg", alt: "Reference screenshot of a curved reception desk", kind: "Inspiration" },
  { title: "Retail display unit", image: "/images/reference-14.jpeg", alt: "Reference drawing of a custom retail display unit", kind: "Inspiration" },
  { title: "Sculptural wood tables", image: "/images/reference-16.jpeg", alt: "Reference screenshot of sculptural wood tables", kind: "Inspiration" },
  { title: "Boutique display", image: "/images/reference-19.jpeg", alt: "Reference image of a boutique jewellery display", kind: "Inspiration" },
  { title: "Floral keepsake", image: "/images/reference-03.jpeg", alt: "Reference floral keepsake presentation", kind: "Inspiration" },
  { title: "Decorative motif", image: "/images/reference-24.jpeg", alt: "Reference image of an Arabic calligraphic motif", kind: "Inspiration" },
  { title: "Custom arch panels", image: "/images/reference-26.jpeg", alt: "Reference image of wrapped arch panels", kind: "Inspiration" },
  { title: "Display plinths", image: "/images/reference-32.jpeg", alt: "Reference image of white cylindrical display plinths", kind: "Inspiration" },
  { title: "Wedding backdrop", image: "/images/reference-33.jpeg", alt: "Reference image of a layered wedding arch backdrop", kind: "Inspiration" },
  { title: "Backdrop and counter", image: "/images/reference-35.jpeg", alt: "Reference image of a white arch backdrop and counter", kind: "Inspiration" },
  { title: "Floral photo moment", image: "/images/reference-02.jpeg", alt: "Reference image of a white floral photo wall", kind: "Inspiration" },
  { title: "Panel backdrop", image: "/images/reference-37.jpeg", alt: "Reference image of a white panel backdrop with flowers", kind: "Inspiration" },
];

export default function StickyFeatures() {
  return (
    <section id="work" className={styles.section}>
      <div className={`container ${styles.heading}`}>
        <div><p className="eyebrow">Services in motion</p><h2 className="section-title">Ideas made tangible.</h2></div>
        <p className="section-copy">A moving look at supplied work photos and inspiration for carpentry, events and florals.</p>
      </div>
      <div className={styles.slider} aria-label="Our work photo carousel">
        <div className={styles.track}>
          {[...work, ...work].map((item, index) => <div className={styles.card} key={`${item.title}-${index}`} aria-hidden={index >= work.length ? "true" : undefined}>
            <div className={styles.image}><Image src={item.image} alt={index >= work.length ? "" : item.alt} fill sizes="(max-width: 600px) 260px, 330px" /></div>
            <div className={styles.caption}><span>{item.kind ?? "Work"} · {String(index % work.length + 1).padStart(2, "0")}</span><h3>{item.title}</h3></div>
          </div>)}
        </div>
      </div>
      <div className={styles.whyBar}><div className="container"><div><span className="eyebrow">Why choose us</span><p>One creative brief. Craft, design and decoration brought together.</p></div><Link href="/why-choose-us" className="button-outline">Discover our approach <span aria-hidden="true">↗</span></Link></div></div>
    </section>
  );
}
