"use client";

/**
 * Sales demos: add ?clinic=Bright+Smiles to any address to show that name across the site.
 * It stays for the rest of the browser tab. ?clinic= with nothing after it goes back.
 *
 * It only works while the clinic's configured name is still a [placeholder], so nobody can
 * rename a real clinic's site with a link.
 */
import { useEffect } from "react";

const KEY = "demo-clinic-name";
const ATTRIBUTES = ["alt", "title", "aria-label", "content"];

export const cleanName = (value: string) => value.replace(/[\u0000-\u001f\u007f<>[\]]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);

export function DemoClinicName({ placeholder }: { placeholder: string }) {
  useEffect(() => {
    if (!placeholder.startsWith("[")) return;
    let name = "";
    try {
      const asked = new URLSearchParams(window.location.search).get("clinic");
      if (asked !== null) sessionStorage.setItem(KEY, cleanName(asked));
      name = sessionStorage.getItem(KEY) ?? "";
    } catch {
      return; // Storage is blocked, so the placeholder stays.
    }
    if (!name) return;

    const swap = (value: string) => value.split(placeholder).join(name);
    const fix = (node: Node) => {
      if (node instanceof Text) {
        const tag = node.parentElement?.tagName;
        if (tag !== "SCRIPT" && tag !== "STYLE" && node.data.includes(placeholder)) node.data = swap(node.data);
      } else if (node instanceof Element) {
        for (const attribute of ATTRIBUTES) {
          const value = node.getAttribute(attribute);
          if (value?.includes(placeholder)) node.setAttribute(attribute, swap(value));
        }
      }
    };
    const fixAll = (root: Node) => {
      fix(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) fix(walker.currentNode);
    };

    fixAll(document.documentElement);
    // Pages change without reloading, so keep watching.
    const observer = new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === "childList") change.addedNodes.forEach(fixAll);
        else fix(change.target);
      }
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
    return () => observer.disconnect();
  }, [placeholder]);

  return null;
}
