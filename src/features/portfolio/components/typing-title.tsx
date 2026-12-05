"use client";

import { useEffect, useState } from "react";

const FULL_TITLE = "Olá, me chamo Harison";

export function TypingTitle() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    let current = "";
    let index = 0;
    let running = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    function loop() {
      if (running) {
        if (index <= FULL_TITLE.length) {
          current += FULL_TITLE.charAt(index);
          setTitle(current);
          index++;
        } else {
          running = false;
          timeoutId = setTimeout(loop, 1000);
          return;
        }
      } else {
        if (index > 0) {
          index--;
          current = current.slice(0, index);
          setTitle(current);
        } else {
          running = true;
          timeoutId = setTimeout(loop, 1000);
          return;
        }
      }
      timeoutId = setTimeout(loop, 70);
    }

    loop();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return <>{title}</>;
}
