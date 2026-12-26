// app/contact/page.tsx
import CheckList from "@/components/list_items";
import ResponsiveImage from "@/components/responsive_image";
import { galleryItems } from "@/static_data/about_video_cards";
import "./about.css";

const features = [
  "Live & actual ratings",
  "No editing or manipulation",
  "Help community make informed decisions",
  "Suggest your own ratings",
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
            <p style={{ color: "white" }}>
              Explore government officials, share your ratings, participate in public opinion polls, and follow
              elections, all in one place.
            </p>
            <div className="glassWrapper">
              <CheckList items={features} />
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-card">
              <img src={item.src} alt={item.alt} />
              <div className="gallery-card-title">{item.title}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
