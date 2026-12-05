"use client";

import { useEffect, useId, useRef } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { HOMEBREW_INSTALL_COMMAND } from "@/lib/links";

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, string>) => void;
    };
  }
}

const FEEDBACK_TIMEOUT_MS = 2000;
const timers = new WeakMap<HTMLButtonElement, number>();
let lastAnnouncement = "";
let listenerRefs = 0;
let teardownListener: (() => void) | null = null;

function reportCopy(button: HTMLButtonElement, ok: boolean) {
  const tip = button.nextElementSibling as HTMLElement | null;
  const previousTimer = timers.get(button);
  if (previousTimer !== undefined) {
    window.clearTimeout(previousTimer);
  }
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok ? "Copied" : "Copy failed";
  if (message === lastAnnouncement) {
    message += "\u00A0";
  }
  lastAnnouncement = message;

  if (tip) {
    tip.textContent = "";
  }
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");

  requestAnimationFrame(() => {
    if (tip) {
      tip.textContent = message;
    }
  });

  const timer = window.setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) {
      tip.textContent = "";
    }
  }, FEEDBACK_TIMEOUT_MS);
  timers.set(button, timer);
}

async function copyFromCommand(button: HTMLButtonElement, target: HTMLElement) {
  const text = target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
    const location = button.getAttribute("data-copy-location") || "unknown";
    window.umami?.track("copy-homebrew", { location });
  } catch {
    reportCopy(button, false);
  }
}

function attachGlobalCopyListener() {
  if (teardownListener) return;

  if ("CommandEvent" in window) {
    const onCommand = (event: Event) => {
      const cmdEvent = event as Event & {
        command?: string;
        source?: EventTarget | null;
      };
      if (
        cmdEvent.command === "--copy" &&
        cmdEvent.source instanceof HTMLButtonElement &&
        cmdEvent.target instanceof HTMLElement
      ) {
        void copyFromCommand(cmdEvent.source, cmdEvent.target);
      }
    };
    document.addEventListener("command", onCommand, true);
    teardownListener = () => document.removeEventListener("command", onCommand, true);
  } else {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const origin = event.target;
      if (!(origin instanceof Element)) return;
      const button = origin.closest<HTMLButtonElement>('button[command="--copy"]');
      if (!button) return;
      const targetId = button.getAttribute("commandfor");
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        void copyFromCommand(button, target);
      }
    };
    document.addEventListener("click", onClick);
    teardownListener = () => document.removeEventListener("click", onClick);
  }
}

export function HomebrewCommand({
  location,
  label,
  className = "",
}: {
  location: string;
  label?: string;
  className?: string;
}) {
  const rawId = useId();
  const codeId = `homebrew-cmd-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    listenerRefs += 1;
    attachGlobalCopyListener();
    return () => {
      listenerRefs -= 1;
      if (listenerRefs <= 0 && teardownListener) {
        teardownListener();
        teardownListener = null;
        listenerRefs = 0;
      }
    };
  }, []);

  return (
    <div className={`inline-flex flex-col items-center gap-1.5 max-w-full ${className}`}>
      {label && (
        <span className="text-xs text-[var(--foreground-muted)]">{label}</span>
      )}
      <div className="inline-flex items-center gap-2 max-w-full pl-3.5 pr-1.5 py-1.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/90 backdrop-blur-md hover:border-[var(--card-border-hover)] transition-colors">
        <Terminal
          aria-hidden="true"
          className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]"
        />
        <code
          id={codeId}
          className="font-mono text-xs sm:text-[13px] text-[var(--foreground)]/92 select-all overflow-x-auto whitespace-nowrap"
        >
          {HOMEBREW_INSTALL_COMMAND}
        </code>
        <span className="relative inline-flex items-center shrink-0">
          <button
            ref={buttonRef}
            type="button"
            {...({ command: "--copy", commandfor: codeId } as Record<string, string>)}
            data-copy-location={location}
            aria-label="Copy Homebrew install command"
            className="homebrew-copy-btn min-w-8 min-h-8 inline-flex items-center justify-center rounded-lg text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] transition-colors cursor-pointer"
          >
            <Copy aria-hidden="true" className="homebrew-icon-copy w-3.5 h-3.5" />
            <Check
              aria-hidden="true"
              className="homebrew-icon-check w-3.5 h-3.5 text-[var(--accent)]"
            />
          </button>
          <span
            role="status"
            className="homebrew-copy-tip pointer-events-none absolute -top-9 right-0 px-2 py-0.5 rounded-md text-[11px] font-medium whitespace-nowrap bg-[var(--card-solid)] border border-[var(--card-border-hover)] text-[var(--foreground)] shadow-lg"
          />
        </span>
      </div>
    </div>
  );
}
