// // app/contact/page.tsx
"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

//hooks

import { usePersons } from "@/app/hooks/usePersons";

// components

import SearchResults from "@/components/search";
import CheckList from "@/components/list_items";
import { SearchInput } from "@/components/search_input";
import PersonRatingCard from "@/app/person/view/component-person-rating-card";
// import PersonRatingCard from "../view/component-person-rating-card";

// css
import "./home.css";

const features = [
  "Rate your politician",
  "Expert Hair Coloring",
  "Personalized Consultation",
  "Premium Beauty Products",
];

interface Person {
  person_id: number;
  category_id: number;
  name: string;
}

export default function Home() {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const { persons, loading, error } = usePersons("/api/person/topratings");
  debugger;
  return (
    <>
      <section className="hero">
        <img src="/images/rotator/1.jpg" alt="Honest Rating" className="hero-bg" />

        <div className="hero-overlay">
          <div className="hero-left">
            <h3>Welcome to Honest Rating</h3>
            <h4>The Rating you were looking for</h4>
            <h5>Discover before you decide</h5>
            <CheckList items={features} />
          </div>

          <div className="hero-right" style={{ border: "solid 1px red" }}>
            <div className="search-container">
              <SearchInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search person..."
                ariaLabel="Search person"
              />
              <SearchResults<Person>
                endpoint="/api/person/search"
                searchTerm={searchTerm}
                renderItem={(person) => <div style={{ color: "red" }}>{person.name}</div>}
                onSelect={(person) => {
                  router.push(`/person/viewpersonrating?person_id=${person.person_id}`);
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* <div className="search-container">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search person..."
          ariaLabel="Search person"
        />
        <SearchResults<Person>
          endpoint="/api/person/search"
          searchTerm={searchTerm}
          renderItem={(person) => <div>{person.name}</div>}
          onSelect={(person) => {
            router.push(`/person/viewpersonrating?person_id=${person.person_id}`);
          }}
        />
      </div> */}
      <div>
        <div className="personsGrid">
          {persons.map((person) => (
            <PersonRatingCard key={person.person_id} person={person} />
          ))}
        </div>
      </div>
    </>
  );
}
