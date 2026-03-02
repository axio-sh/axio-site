"use client";

import { useEffect } from "react";

const commands = [
  "axio chat",
  "axio run \"audit tool policy scopes\"",
  "axio connect",
  "@explore map provider auth flow",
  "/model",
];

function utcTime() {
  return new Date().toISOString().slice(11, 19);
}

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
          (entries, currentObserver) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                return;
              }
              entry.target.classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.12 },
        );

        revealNodes.forEach((node, index) => {
          node.style.transitionDelay = `${Math.min(index * 65, 340)}ms`;
          observer?.observe(node);
        });
      }
    }

    const topbar = document.querySelector<HTMLElement>(".site-header");
    const onScroll = () => {
      topbar?.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const clockNode = document.getElementById("terminal-time");
    let clockIntervalId: number | undefined;
    if (clockNode) {
      clockNode.textContent = utcTime();
      clockIntervalId = window.setInterval(() => {
        clockNode.textContent = utcTime();
      }, 1000);
    }

    const commandNode = document.getElementById("rotating-command");
    let timeoutId: number | undefined;

    if (commandNode) {
      let commandIndex = 0;
      let charIndex = 0;
      let erasing = false;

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
            timeoutId = window.setTimeout(tick, 1200);
          } else {
            timeoutId = window.setTimeout(tick, 38);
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
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);

      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }

      if (clockIntervalId) {
        window.clearInterval(clockIntervalId);
      }
    };
  }, []);

  return null;
}
