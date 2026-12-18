"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import styles from "./Navbar.module.css";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#why-choose-us", label: "Why Choose Us" },
  { href: "/#work", label: "Our Work" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Main navigation">
        <Link href="/" className={styles.logo} onClick={() => setIsOpen(false)} aria-label="Al Amwaj Carpentry home">
          <Image src="/images/al-amwaj-logo.png" alt="Al Amwaj Carpentry" width={340} height={110} priority />
        </Link>
        <button className={styles.mobileToggle} type="button" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="primary-menu">
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <div id="primary-menu" className={`${styles.navLinks} ${isOpen ? styles.open : ""}`}>
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={`${styles.navLink} ${pathname === link.href ? styles.active : ""}`}>{link.label}</Link>)}
          <Link href="/#contact" onClick={() => setIsOpen(false)} className={styles.quoteLink}>Get in touch <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </nav>
    </header>
  );
}
