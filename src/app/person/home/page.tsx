// // app/contact/page.tsx
"use client";

import "./home.css";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <section className="hero">
  <div className="hero-image">
 <img src="/images/rotator/1.jpg"></img>
  <div className="hero-content">
      <h6>WELCOME TO ABC</h6>
      <h4>The Rating you were looking for</h4>
      <h6>Discover the art of beauty and relaxation.</h6>
    </div>
    <svg
      className="hero-wave"
      viewBox="0 0 1440 150"
      preserveAspectRatio="none"
    >
      <path
        d="M0,60 C360,150 900,0 1440,80 L1440,150 L0,150 Z"
        fill="white"
      />
    </svg>
  </div>
</section>

    </>
  );
}
