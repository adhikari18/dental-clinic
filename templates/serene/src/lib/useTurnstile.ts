"use client";

import { useEffect, useRef } from "react";
import { clinicConfig } from "@/content/clinicConfig";

/**
 * Cloudflare Turnstile: checks that a booking comes from a person, without a puzzle.
 * Formspark confirms the result with the secret key saved in the form's settings there; this
 * half alone protects nothing. Development uses Cloudflare's public test key.
 * https://developers.cloudflare.com/turnstile/
 */
const SITE_KEY = process.env.NODE_ENV === "development" ? "1x00000000000000000000AA" : clinicConfig.turnstileSiteKey;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const WAIT_MS = 10_000;

interface Turnstile {
  render(element: HTMLElement, options: Record<string, unknown>): string | undefined;
  reset(id: string): void;
  remove(id: string): void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;
function load(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      loading = undefined; // Lets the next visit to the form try again.
      reject(new Error("Turnstile did not load"));
    };
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : fail());
    script.onerror = fail;
    document.head.append(script);
  });
  return loading;
}

export function useTurnstile() {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const token = useRef("");
  const failed = useRef(false);
  const boxShowing = useRef(false);
  const expired = useRef(false);

  useEffect(() => {
    if (!SITE_KEY) return;
    let gone = false;
    load()
      .then((turnstile) => {
        if (gone || !box.current) return;
        widget.current = turnstile.render(box.current, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          theme: "light",
          size: box.current.clientWidth < 300 ? "compact" : "flexible",
          callback: (value: string) => {
            token.current = value;
            failed.current = false;
          },
          "before-interactive-callback": () => (boxShowing.current = true),
          "after-interactive-callback": () => (boxShowing.current = false),
          // A proof lasts 5 minutes. Get a new one when the form is sent, not over and over on an idle page.
          "refresh-expired": "never",
          "expired-callback": () => {
            token.current = "";
            expired.current = true;
          },
          "error-callback": () => {
            token.current = "";
            failed.current = true;
            return true;
          },
        });
      })
      .catch(() => (failed.current = true));
    return () => {
      gone = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
      token.current = "";
    };
  }, []);

  return {
    box,
    /** The proof to send with the form, waiting a little if the check is still running. Throws a message for the visitor. */
    async getToken() {
      if (!SITE_KEY) return "";
      if (expired.current || failed.current) this.reset();
      for (const end = Date.now() + WAIT_MS; !token.current && !failed.current && !boxShowing.current && Date.now() < end; ) {
        await new Promise((done) => setTimeout(done, 100));
      }
      if (token.current) return token.current;
      throw new Error(
        boxShowing.current
          ? "Please complete the robot check above the button, then send your request again."
          : "We couldn't confirm that you're not a robot. Please try again or call the clinic."
      );
    },
    /** Each proof works once, so a second try needs a new one. */
    reset() {
      if (boxShowing.current) return; // The visitor still has to complete this one.
      token.current = "";
      failed.current = false;
      expired.current = false;
      if (widget.current) window.turnstile?.reset(widget.current);
    },
  };
}
