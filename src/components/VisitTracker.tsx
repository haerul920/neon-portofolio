"use client";

import { useEffect } from "react";

export default function VisitTracker() {
  useEffect(() => {
    const recordVisit = async () => {
      try {
        // Check if we've already recorded a visit this session to avoid duplicates
        const visited = sessionStorage.getItem("visited");
        if (visited) return;

        await fetch("/api/visit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            path: window.location.pathname,
          }),
        });

        sessionStorage.setItem("visited", "true");
      } catch (error) {
        console.error("Failed to record visit:", error);
      }
    };

    recordVisit();
  }, []);

  return null;
}
