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
  { label: "About", href: "/about" },
  { label: "Categories", href: "/person/view" },
  { label: "Suggest", href: "/services1" },
  {
    label: "Administration",
    children: [
      { label: "Add Person", href: "/person/addperson" },
      { label: "Edit Person", href: "/person/edit" },
      { label: "Add Rating", href: "/person/rating" },
      { label: "Add Question", href: "/person/questions" },
    ],
  },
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
      {/* <DirectContact /> */}
      <div className={styles.container}>
        {/* Brand */}
        <Link href="/" className={styles.brand} onClick={handleLinkClick}>
          <img
            src="/images/rating.png"
            alt="My App Logo"
            style={{ width: "100px", height: "auto", border: "1px solid #f2d65a", borderRadius: "50%" }}
          />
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
