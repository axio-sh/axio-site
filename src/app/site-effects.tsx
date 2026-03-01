"use client";

import { useEffect } from "react";

const commands = [
  'axio run "refactor provider selection"',
  "axio chat",
  "axio connect",
  "@explore find where auth is loaded",
  "/model",
];

export function SiteEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    let observer: IntersectionObserver | null = null;

    if (revealNodes.length > 0) {
      if (reduceMotion || !("IntersectionObserver" in window)) {
        revealNodes.forEach((node) => node.classList.add("is-visible"));
      } else {
        observer = new IntersectionObserver(
          (entries, current) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                return;
              }
              entry.target.classList.add("is-visible");
              current.unobserve(entry.target);
            });
          },
          { threshold: 0.16 },
        );

        revealNodes.forEach((node, index) => {
          node.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
          observer?.observe(node);
        });
      }
    }

    const commandNode = document.getElementById("rotating-command");
    if (!commandNode) {
      return () => {
        observer?.disconnect();
      };
    }

    let commandIndex = 0;
    let charIndex = 0;
    let erasing = false;
    let timeoutId: number | undefined;

    const tick = () => {
      const active = commands[commandIndex];

      if (reduceMotion) {
        commandNode.textContent = active;
        commandIndex = (commandIndex + 1) % commands.length;
        timeoutId = window.setTimeout(tick, 2200);
        return;
      }

      if (!erasing) {
        charIndex += 1;
        commandNode.textContent = active.slice(0, charIndex);
        if (charIndex >= active.length) {
          erasing = true;
          timeoutId = window.setTimeout(tick, 1100);
        } else {
          timeoutId = window.setTimeout(tick, 40);
        }
        return;
      }

      charIndex -= 1;
      commandNode.textContent = active.slice(0, Math.max(charIndex, 0));
      if (charIndex <= 0) {
        erasing = false;
        commandIndex = (commandIndex + 1) % commands.length;
        timeoutId = window.setTimeout(tick, 210);
      } else {
        timeoutId = window.setTimeout(tick, 24);
      }
    };

    tick();

    return () => {
      observer?.disconnect();
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return null;
}
