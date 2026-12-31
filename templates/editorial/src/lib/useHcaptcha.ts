"use client";

import { useEffect, useRef } from "react";
import { HCAPTCHA_SITE_KEY } from "./appointmentRequest.mjs";

/**
 * Invisible hCaptcha: runs when the form is sent and shows a puzzle only if it has doubts.
 * The server confirms the result (see appointmentRequest.mjs); this half alone protects
 * nothing. Development uses hCaptcha's public test key, which always passes.
 * https://docs.hcaptcha.com/invisible
 */
const SITE_KEY = process.env.NODE_ENV === "development" ? "10000000-ffff-ffff-ffff-000000000001" : HCAPTCHA_SITE_KEY;
const LOAD_MS = 10_000;

interface HCaptcha {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  execute(id: string, options: { async: true }): Promise<{ response: string }>;
  reset(id: string): void;
  remove(id: string): void;
}
declare global {
  interface Window {
    hcaptcha?: HCaptcha;
    onHcaptchaLoad?: () => void;
  }
}

let loading: Promise<HCaptcha> | undefined;
function load(): Promise<HCaptcha> {
  loading ??= new Promise<HCaptcha>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      loading = undefined; // Lets the next try load it again.
      reject(new Error("hCaptcha did not load"));
    };
    const timer = setTimeout(fail, LOAD_MS);
    window.onHcaptchaLoad = () => {
      clearTimeout(timer);
      if (window.hcaptcha) resolve(window.hcaptcha);
      else fail();
    };
    script.src = "https://js.hcaptcha.com/1/api.js?onload=onHcaptchaLoad&render=explicit&recaptchacompat=off&sentry=false";
    script.async = true;
    script.onerror = () => {
      clearTimeout(timer);
      fail();
    };
    document.head.append(script);
  });
  return loading;
}

export function useHcaptcha() {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!SITE_KEY) return;
    load().catch(() => {}); // Ready by the time the form is sent. getToken reports any problem.
    return () => {
      if (widget.current !== undefined) window.hcaptcha?.remove(widget.current);
      widget.current = undefined;
    };
  }, []);

  return {
    box,
    enabled: Boolean(SITE_KEY),
    /** The proof to send with the form. Each works once, so every try gets a new one. Throws a message for the visitor. */
    async getToken() {
      if (!SITE_KEY) return "";
      try {
        const hcaptcha = await load();
        if (widget.current === undefined) {
          widget.current = hcaptcha.render(box.current!, { sitekey: SITE_KEY, size: "invisible" });
        } else {
          hcaptcha.reset(widget.current);
        }
        return (await hcaptcha.execute(widget.current, { async: true })).response;
      } catch (error) {
        // hCaptcha rejects with a code, such as "challenge-closed" when the visitor dismisses the puzzle.
        throw new Error(
          error === "challenge-closed" || error === "challenge-expired"
            ? "Please complete the security check to send your request, or call the clinic."
            : "The security check couldn't run. Please try again or call the clinic."
        );
      }
    },
  };
}
