// app/contact/page.tsx
import CheckList from "@/components/list_items";
import ResponsiveImage from "@/components/responsive_image";
import { galleryItems } from "@/static_data/about_video_cards";
import "@/app/home.css";

const features = [
  "Unfiltered, live ratings by everyday Pakistanis",
  "No editing, no censorship, no manipulation",
  "Don't let anyone silence your opinion",
  "Speak up and help our community stay informed",
];

const missionPoints = [
  "Promoting honest, unfiltered opinions from everyday citizens",
  "Standing peacefully against military overreach and tyranny",
  "Rejecting terrorism and all forms of violence",
  "Giving every voice a safe place to be heard",
];

export default function Home() {
  const rawBasePath = process.env.NEXT_PUBLIC_PROFILE_IMAGE_PATH_VERCEL ?? "";
  const vercelImageBasePath = rawBasePath && !rawBasePath.endsWith("/") ? `${rawBasePath}/` : rawBasePath;

  return (
    <>
      <section className="hero">
        <ResponsiveImage
          smallImage={`${vercelImageBasePath}background-sm.jpg`}
          largeImage={`${vercelImageBasePath}background.jpg`}
          alt="Honest Rating"
          className="hero-bg"
        />

        <div className="hero-overlay">
          <div className="hero-left">
            <h3>Know your representative</h3>
            <h5>Make your voice count</h5>
            <p style={{ color: "white" }}>Don't be cowardly. Speak up and help our community stay informed1.</p>
          </div>
          <div className="hero-right">
            <p>
              This platform was created by an independent IT professional who closely follows developments in Pakistan
              and remains deeply committed to democratic values, transparency, and freedom of speech. With no official
              affiliation or membership in any political party, this project exists solely to give everyday citizens a
              neutral, honest space to share their opinions, stay informed, and keep their voices heard without
              censorship or outside influence.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-container">
          <h2 className="mission-title">Our Purpose: Honest Voices, Real Accountability</h2>
          <p className="mission-text">
            We are here solely to promote honest, independent public opinion. We believe every citizen deserves the
            right to speak openly without fear—raising our collective voice against the tyranny of military rule and
            standing firmly against terrorism in all its forms.
          </p>
          <p className="mission-text">
            Our mission is grounded in two fundamental principles: freedom of speech and the rule of law. A strong
            society depends on transparent institutions, equal justice for all, and the right of everyday people to
            express their views peacefully without censorship or intimidation.
          </p>
          <div className="mission-checklist">
            <CheckList items={missionPoints} />
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <a key={item.id} href={item.src} target="_blank" rel="noopener noreferrer" className="gallery-card">
              <div className="video-thumb-wrapper">
                <img src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`} alt={item.alt} />
                {/* YouTube Play Icon Overlay */}
                <span className="youtube-play-icon" aria-hidden="true">
                  <svg viewBox="0 0 68 48" width="60" height="42">
                    <path
                      d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55
                C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19
                C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24
                S67.94,13.05,66.52,7.74z"
                      fill="#FF0000"
                    />
                    <path d="M 45,24 27,14 27,34" fill="#FFFFFF" />
                  </svg>
                </span>
              </div>
              <div className="gallery-card-title">{item.title}</div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
