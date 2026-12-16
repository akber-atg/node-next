// // app/contact/page.tsx
"use client";

import { useActionState, useEffect, useState } from "react";
import UniversalPopUp from "@/components/universal_popup";
import FourTwoGrid from "@/components/four-two-grid";
import ImageRotator from "@/components/ImageRotator";
import data from "@/static_data/rotator_images.json";


export default function TestPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);


  const POPUP_KEY = "thekey1";

  useEffect(() => {
    const alreadyShown = localStorage.getItem(POPUP_KEY);
    if (!alreadyShown) {
      setIsDialogOpen(true);
    }
  }, []);
  
  function handleClick() {
   
    setIsDialogOpen(true)

  }


  return (
    <>

    <svg viewBox="0 0 300 100" width="300">
  <defs>
    <path
      id="textArc"
      d="M 30,80 Q 150,-20 270,80"
    />
  </defs>

  <text fill="#c08497" fontSize="20">
    <textPath href="#textArc" startOffset="50%" textAnchor="middle">
      To Try Something once in a while
    </textPath>
  </text>
</svg>

      <button type="button" onClick={handleClick}>
        {""}Open Popup{" "}

      </button>

        <UniversalPopUp
          isOpen={isDialogOpen}
          onClose={() =>{setIsDialogOpen(false);}}
          title="This is title"
          subTitle="This is subtitle"
          description="This is a sample description for the popup."
          popupKey={POPUP_KEY}
          btnText="something"
          btnUrl="http://akberalikhan.com"
          imageUrl="/images/landingpage/mobile-full-screen.png/"
        />

        <FourTwoGrid />


  <ImageRotator
      images={data.filter((item)=>item.category=="waxing")}
      direction="left"
      interval={3000}
      width="100%"
      height="20vh"
    />
    
    </>
  );
}
