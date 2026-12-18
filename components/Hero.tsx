"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Hero.module.css";

const heroImages = [
  "/images/hero-wedding.webp",
  "/images/hero-interior.webp",
  "/images/hero-florals.webp",
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.copy}>
        <p className="eyebrow">Al Amwaj Carpentry · UAE</p>
        <h1>Made to shape<br /><em>every moment.</em></h1>
        <p className={styles.lead}>Bespoke carpentry, beautiful interiors and thoughtful event décor — from the first idea to the final detail.</p>
        <div className={styles.actions}>
          <Link href="/#services" className="button-primary">Explore services <FiArrowUpRight aria-hidden="true" /></Link>
          <Link href="/#work" className="button-outline">View our work</Link>
        </div>
        <div className={styles.serviceLine}><span>01 / Carpentry</span><span>02 / Event décor</span><span>03 / Florals</span></div>
      </div>
      <div className={styles.visual}>
        {heroImages.map((src, index) => (
          <div className={`${styles.slide} ${activeImage === index ? styles.activeSlide : ""}`} key={src} aria-hidden="true">
            <Image src={src} alt="" fill priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes="(max-width: 900px) 100vw, 54vw" />
          </div>
        ))}
        <div className={styles.visualLabel}><span>Crafted for your space</span><span>Styled for your story</span></div>
      </div>
    </section>
  );
}
