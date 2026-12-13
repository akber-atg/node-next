"use client";

import { useState } from "react";
import "./component-profile.css";

export interface ProfileProps {
  profile: string;
  imageUrl?: string;
}

export default function Profile({ profile, imageUrl }: ProfileProps) {
  const [showProfile, setShowProfile] = useState(true);

  return (
    <fieldset className="profile-box">
      <legend className="section-legend">
        <span>Profile</span>

        <button
          type="button"
          onClick={() => setShowProfile((prev) => !prev)}
          className="toggle-btn"
          aria-expanded={showProfile}
          aria-label={showProfile ? "Collapse profile" : "Expand profile"}
        >
          {showProfile ? "−" : "+"}
        </button>
      </legend>

      {showProfile && (
        <div className="profile-content">
          {imageUrl && (
            <div className="profile-image-wrap">
              <img src={imageUrl} alt="Profile" className="profile-image" />
            </div>
          )}

          <div className="profile-details">
            <p className="profile-text">{profile}</p>
          </div>
        </div>
      )}
    </fieldset>
  );
}
