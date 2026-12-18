import styles from "./ScrollMarquee.module.css";

export default function ScrollMarquee() {
  const words = "CUSTOM CARPENTRY  ✦  EVENT DÉCOR  ✦  FLORAL DESIGN  ✦  INTERIOR FIT-OUT  ✦  ";
  return <div className={styles.bar} aria-label="Custom carpentry, event décor, floral design, interior fit-out"><div className={styles.track} aria-hidden="true"><span>{words}</span><span>{words}</span></div></div>;
}
