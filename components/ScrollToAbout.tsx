"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function ScrollToAbout() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("scrollTo") === "about") {
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [searchParams]);

  return null;
}
