// src/components/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./header.module.css";
import DirectContact from "../../components/direct_contact";

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "Galleries",
    children: [
      { label: "Gallery", href: "/gallery" },
      { label: "Server Images", href: "/getServerImages" },
      { label: "Photo Light Gallery", href: "/photogallery" },
      { label: "Upload Image", href: "/upload" },
    ],
  },
  {
    label: "Coupons",
    children: [
      { label: "View Coupons", href: "/coupon/list" },
      { label: "Add Coupons", href: "/coupon" },
    ],
  },
  {
    label: "Alerts",
    children: [
      { label: "GET Alerts", href: "/alerts-temp/getall" },
      { label: "Add Alert", href: "/alerts-temp" },
    ],
  },
  {
    label: "Ratings",
    children: [
      { label: "Add Person", href: "/person/addperson" },
      { label: "Edit Person", href: "/person/edit" },
      { label: "View Rating By Category", href: "/person/view" },
      { label: "Add Rating", href: "/person/rating" },
      { label: "Add Question", href: "/person/questions" },
      { label: "Home", href: "/person/home" },
    ],
  },
  { label: "Sandbox", href: "/test" },
  { label: "Contact Us", href: "/contactus" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const pathname = usePathname();

  const handleLinkClick = () => {
    setIsOpen(false);
    setOpenSubMenu(null);
  };

  const toggleSubMenu = (label: string) => {
    setOpenSubMenu((prev) => (prev === label ? null : label));
  };

  // Highlight parent if its own href matches OR any child href matches
  const isItemActive = (item: NavItem) => {
    if (item.href && pathname === item.href) return true;
    if (item.children) {
      return item.children.some((child) => pathname === child.href);
    }
    return false;
  };

  return (
    <nav className={styles.nav}>
      <DirectContact />
      <div className={styles.container}>
        {/* Brand */}
        <Link href="/" className={styles.brand} onClick={handleLinkClick}>
          MyApp
        </Link>

        {/* Desktop List */}
        <ul className={styles.desktopList}>
          {navLinks.map((item) => {
            const active = isItemActive(item);

            if (item.children) {
              const isSubOpen = openSubMenu === item.label;

              return (
                <li
                  key={item.label}
                  className={styles.dropdownItem}
                  onMouseEnter={() => setOpenSubMenu(item.label)}
                  onMouseLeave={() => setOpenSubMenu(null)}
                >
                  <button
                    type="button"
                    className={`${styles.navLink} ${styles.dropdownTrigger} ${active ? styles.navLinkActive : ""}`}
                    aria-expanded={isSubOpen}
                    onClick={() => toggleSubMenu(item.label)}
                  >
                    {item.label} <span className={styles.caret}>▾</span>
                  </button>

                  {isSubOpen && (
                    <ul className={styles.dropdownMenu}>
                      {item.children.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={handleLinkClick}
                              className={`${styles.dropdownLink} ${subActive ? styles.navLinkActive : ""}`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href!}
                  onClick={handleLinkClick}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Hamburger Button */}
        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileList}>
            {navLinks.map((item) => {
              const active = isItemActive(item);

              if (item.children) {
                const isExpanded = openSubMenu === item.label;
                return (
                  <li key={item.label} className={styles.mobileItem}>
                    <button
                      type="button"
                      onClick={() => toggleSubMenu(item.label)}
                      className={`${styles.mobileLink} ${styles.mobileSubTrigger} ${
                        active ? styles.mobileLinkActive : ""
                      }`}
                    >
                      <span>{item.label}</span>
                      <span>{isExpanded ? "▴" : "▾"}</span>
                    </button>

                    {isExpanded && (
                      <ul className={styles.mobileSubList}>
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={handleLinkClick}
                                className={`${styles.mobileSubLink} ${subActive ? styles.mobileLinkActive : ""}`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href} className={styles.mobileItem}>
                  <Link
                    href={item.href!}
                    onClick={handleLinkClick}
                    className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
