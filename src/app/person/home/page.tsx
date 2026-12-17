// // app/contact/page.tsx
"use client";

import "./home.css";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import SearchResults from "@/components/search";

import CheckList from "@/components/list_items";

const features = [
  "Professional Hair Styling",
  "Expert Hair Coloring",
  "Personalized Consultation",
  "Premium Beauty Products",
];

interface Person {
    person_id: number;
    category_id:number;
    name: string;
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <section className="hero">
        <div className="hero-image">
          <img src="/images/rotator/1.jpg"></img>
          <div className="hero-content">
            <h6>WELCOME TO ABC</h6>
            <h4>The Rating you were looking for</h4>
            <h6>Discover the art of beauty and relaxation.</h6>
            <CheckList items={features} />
          </div>
          <svg className="hero-wave" viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d="M0,60 C360,150 900,0 1440,80 L1440,150 L0,150 Z" fill="white" />
          </svg>
        </div>
      </section>
      <input
        type="text"
        placeholder="Search person..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <SearchResults<Person>
        endpoint="/api/person/search"
        searchTerm={searchTerm}
        renderItem={(person) => (
          <div key={person.person_id}>
            {person.name} 
          </div>
        )}
      />
    </>
  );
}
