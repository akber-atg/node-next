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

// css
import "./home.css";
import ResponsiveImage from "@/components/responsive_image";

const features = [
  "Live & actual ratings",
  "No editing or manipulation",
  "Help community make informed decisions",
  "Suggest your own ratings",
];

interface Person {
  person_id: number;
  category_id: number;
  name: string;
}

export default function Home() {
  const imageBasePath = process.env.NEXT_PUBLIC_PROFILE_IMAGE_PATH ?? "/images/rotator/";
  const vercelImageBasePath = process.env.NEXT_PUBLIC_PROFILE_IMAGE_PATH_VERCEL ?? "";
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const { persons, loading, error } = usePersons("/api/person/topratings");
  return (
    <>
      <section className="hero">
        <ResponsiveImage
          smallImage={`${vercelImageBasePath}background-sm.jpg`}
          largeImage={`${vercelImageBasePath}background.jpg`}
          alt="Honest Rating"
          className="hero-bg"
        />

        {/* <img src={`${vercelImageBasePath}` + "background.jpg"} alt="Honest Rating" className="hero-bg" /> */}

        <div className="hero-overlay">
          <div className="hero-left">
            <h3>Know your representative</h3>
            <h5>Make your voice count</h5>
            <p style={{ color: "white" }}>
              Explore government officials, share your ratings, participate in public opinion polls, and follow
              elections, all in one place.{" "}
            </p>
            <div className="glassWrapper">
              <CheckList items={features} />
            </div>
          </div>

          <div className="hero-right ">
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
                renderItem={(person) => <div className="search-results">{person.name}</div>}
                onSelect={(person) => {
                  router.push(`/person/viewpersonrating?person_id=${person.person_id}`);
                }}
              />
            </div>
          </div>
        </div>
      </section>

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
