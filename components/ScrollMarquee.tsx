import { FiStar } from "react-icons/fi";
import styles from "./ScrollMarquee.module.css";

const services = ["CUSTOM CARPENTRY", "EVENT DÉCOR", "FLORAL DESIGN", "INTERIOR FIT-OUT"];

export default function ScrollMarquee() {
  return <div className={styles.bar} aria-label="Custom carpentry, event décor, floral design, interior fit-out"><div className={styles.track} aria-hidden="true">{[0, 1].map(copy => <div className={styles.group} key={copy}>{services.map(service => <span className={styles.item} key={service}>{service}<FiStar aria-hidden="true" /></span>)}</div>)}</div></div>;
}
