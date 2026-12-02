// // app/contact/page.tsx
"use client";

import { useActionState, useEffect, useState } from "react";
import UniversalPopUp from "@/components/universal_popup";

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
      <button type="button" onClick={handleClick}>
        {" "}
        click here{" "}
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

    </>
  );
}
