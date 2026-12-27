// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import styles from "./footer.module.css";
import { Phone, Mail } from "lucide-react";

interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

const serviceColumns: FooterColumn[] = [
  {
    title: "Ratings & Reviews",
    links: [
      { label: "Collect Ratings", href: "/services/nextjs" },
      { label: "Headless CMS", href: "/services/cms" },
      { label: "API Development", href: "/services/api" },
      { label: "Performance Audit", href: "/services/performance" },
    ],
  },
  {
    title: "Cloud Services",
    links: [
      { label: "AWS Architecture", href: "/services/aws" },
      { label: "Cloud Migration", href: "/services/migration" },
      { label: "DevOps & CI/CD", href: "/services/devops" },
      { label: "Serverless Solutions", href: "/services/serverless" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          {/* 1. Logo (first column) */}
          <div className={`${styles.columnItem} ${styles.mainLogo}`}>
            {/* <h3 className={styles.brandTitle}>Akber Ali</h3> */}
            <img src="/images/rating.png" alt="My App Logo" style={{ width: "200px", height: "auto" }} />
          </div>

          {/* 2–3. Service Columns */}
          {serviceColumns.map((col) => (
            <div key={col.title} className={`${styles.columnItem} ${styles.address}`}>
              <strong>{col.title}</strong>
              <ul className={styles.linkList}>
                {col.links.map((link) => (
                  <li key={link.href} className={styles.linkItem}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 4. Address */}
          <div className={styles.columnItem}>
            <address className={styles.address}>
              <strong>Contact</strong>
              {/* <br />
              700 SE Prairie Park Ln,
              <br />
              Suite 400 */}
              <br />
              Waukee, IA 50263
            </address>

            <p className={styles.contactItem}>
              <Mail size={18} className={styles.contactIcon} />{" "}
              <a href="mailto:akberali@akberalikhan.com" className={styles.contactLink}>
                akberali@akberalikhan.com
              </a>
            </p>
            <p className={styles.contactItem}>
              <Phone size={18} className={styles.contactIcon} />{" "}
              <a href="tel:+16417810366" className={styles.contactLink}>
                +1 (641) 781-0366
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className={styles.bottomBar}>
          <p className={styles.copy}>&copy; {currentYear} Public Ratings. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="/privacy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.legalLink}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
