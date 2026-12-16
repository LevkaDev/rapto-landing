"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { windowReopenFAQ } from "@/lib/faq";
import { HomebrewCommand } from "../components/HomebrewCommand";
import DocsSearch from "./DocsSearch";
import {
  ArrowLeft,
  Settings,
  Keyboard,
  Monitor,
  LayoutGrid,
  Layers,
  ArrowLeftRight,
  Maximize2,
  Undo2,
  MoveHorizontal,
  Grid3X3,
  PinOff,
  ShieldCheck,
  ChevronRight,
  Download,
  Menu,
  X,
  PlayCircle,
  Zap,
  Ban,
  PanelTop,
  Search,
  Sparkles,
  Briefcase,
  Terminal,
} from "lucide-react";

const ACCENT = "#BFFF00";

// Navigation component
function DocsNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header>
      <nav aria-label="Documentation" className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-xl border-b border-[var(--card-border)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 max-[360px]:gap-1">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/app-icon.png" alt="" width={32} height={32} />
              <span className="font-display font-bold text-lg">Rapto</span>
            </Link>
            <span aria-hidden="true" className="text-[var(--foreground-muted)]">/</span>
            <Link href="/docs" aria-current="page" className="font-medium text-[var(--accent)]">
              Documentation
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/#features"
              className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors text-sm"
            >
              Features
            </Link>
            <Link
              href="/#faq"
              className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors text-sm"
            >
              FAQ
            </Link>
            <a
              href="https://github.com/LevkaDev/Rapto"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors text-sm"
            >
              GitHub
            </a>
            <Link
              href="/download"
              className="btn-primary !py-2 !px-4 text-sm"
            >
              <Download aria-hidden="true" className="w-4 h-4" />
              Download
            </Link>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="docs-mobile-menu"
            className="md:hidden p-2 min-w-11 min-h-11 flex items-center justify-center text-[var(--foreground-muted)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div id="docs-mobile-menu" className="md:hidden bg-[var(--background)]/95 backdrop-blur-xl border-b border-[var(--card-border)] px-6 py-4">
            <div className="flex flex-col gap-4">
              <Link href="/#features" className="text-[var(--foreground-muted)]">Features</Link>
              <Link href="/#faq" className="text-[var(--foreground-muted)]">FAQ</Link>
              <a href="https://github.com/LevkaDev/Rapto" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground-muted)]">GitHub</a>
              <Link href="/download" className="text-[var(--accent)] font-medium">Download</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

// Table of Contents
function TableOfContents() {
  const sections = [
    { id: "getting-started", title: "Getting Started", icon: PlayCircle },
    { id: "modes", title: "Operating Modes", icon: Zap },
    { id: "desktops-bar", title: "Desktops Bar", icon: PanelTop },
    { id: "keyboard", title: "Keyboard Shortcuts", icon: Keyboard },
    { id: "templates", title: "Layouts", icon: Grid3X3 },
    { id: "features", title: "Features", icon: LayoutGrid },
    { id: "cli", title: "CLI & Automation", icon: Terminal },
    { id: "settings", title: "Settings", icon: Settings },
    { id: "troubleshooting", title: "Troubleshooting", icon: ShieldCheck },
  ];

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24 space-y-2">
        <h3 className="font-display font-semibold text-sm text-[var(--foreground-muted)] uppercase tracking-wider mb-4">
          Contents
        </h3>
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-all group"
          >
            <section.icon className="w-4 h-4" />
            <span className="text-sm">{section.title}</span>
            <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>
    </aside>
  );
}

// Section component
function Section({
  id,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 mb-6"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${ACCENT}20` }}
        >
          <Icon className="w-5 h-5" style={{ color: ACCENT }} />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold">{title}</h2>
      </motion.div>
      <div className="prose prose-invert max-w-none">{children}</div>
    </section>
  );
}

// Keep the original line breaks for copying and give search a target for each command.
function CommandExamples({ children }: { children: string }) {
  return (
    <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] text-xs sm:text-sm leading-relaxed text-[var(--foreground)] font-mono">
      {children.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && "\n"}
          {line && !line.startsWith("#") ? (
            <code className="motion-reduce:[&.docs-search-hit]:text-[var(--accent)]">{line}</code>
          ) : line}
        </Fragment>
      ))}
    </pre>
  );
}

// Info box component
function InfoBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "tip" | "warning" }) {
  const colors = {
    info: { bg: "#00FFE520", border: "#00FFE5", text: "#00FFE5" },
    tip: { bg: `${ACCENT}20`, border: ACCENT, text: ACCENT },
    warning: { bg: "#FFB80020", border: "#FFB800", text: "#FFB800" },
  };

  return (
    <div
      className="rounded-xl p-4 my-4 border"
      style={{
        backgroundColor: colors[type].bg,
        borderColor: `${colors[type].border}40`,
      }}
    >
      <p className="text-sm leading-relaxed m-0" style={{ color: "var(--foreground)" }}>
        {children}
      </p>
    </div>
  );
}

// Keyboard shortcut display
function Shortcut({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((key, i) => (
        <span key={i}>
          <kbd
            className="px-2 py-1 rounded-md text-xs font-mono font-medium"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 2px 0 var(--card-border)",
            }}
          >
            {key}
          </kbd>
          {i < keys.length - 1 && <span className="mx-1 text-[var(--foreground-muted)]">+</span>}
        </span>
      ))}
    </span>
  );
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <DocsNavigation />

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Rapto <span style={{ color: ACCENT }}>Documentation</span>
          </h1>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl">
            Learn how to organize your windows efficiently with Rapto. This guide covers all features and settings to help you get the most out of the app.
          </p>
        </motion.div>

        <DocsSearch />

        <div className="flex gap-12">
          <TableOfContents />

          <div className="flex-1 min-w-0 max-w-3xl">
            {/* Getting Started */}
            <Section id="getting-started" title="Getting Started" icon={PlayCircle}>
              <h3 className="font-display text-xl font-semibold mb-3">Installation</h3>
              <ol className="list-decimal list-inside space-y-2 text-[var(--foreground-muted)] mb-5">
                <li>Download Rapto from the website or{" "}
                  <a href="https://github.com/LevkaDev/Rapto/releases/latest" target="_blank" rel="noopener noreferrer" style={{ color: ACCENT }}>GitHub Releases</a>{" "}
                  and open the DMG file
                </li>
                <li>Drag Rapto to your Applications folder</li>
                <li>Launch Rapto — it will appear in your menu bar</li>
              </ol>
              <div className="mb-6">
                <p className="text-sm text-[var(--foreground-muted)] mb-2">Or install with Homebrew:</p>
                <HomebrewCommand location="docs" className="items-start" />
              </div>
              <p className="text-[var(--foreground-muted)] mb-6">
                Rapto is free and open source under the GNU General Public License v3.0 or later. The code is on GitHub at{" "}
                <a href="https://github.com/LevkaDev/Rapto" target="_blank" rel="noopener noreferrer" style={{ color: ACCENT }}>github.com/LevkaDev/Rapto</a>, and contributions are welcome.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3">Required Permissions</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Rapto asks for two permissions. The first is required, the second is optional:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: ACCENT }} />
                  <div>
                    <strong>Window control</strong> lets Rapto move and resize windows. Open System Settings → Privacy &amp; Security.
                    <ul className="mt-3 list-disc space-y-2 pl-5">
                      <li>On macOS 27.3 and later, open System &amp; App Protection Override and add Rapto. Choose “Override System Protections” to let Rapto arrange windows across all apps and switch desktops. This gives Rapto full control of your Mac.</li>
                      <li>If you prefer “Choose Apps”, Rapto can arrange windows only in the apps you allow and can’t switch desktops. Choose “Always” for each app you want to tile automatically.</li>
                      <li>On earlier versions of macOS, open Accessibility and turn on Rapto.</li>
                    </ul>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: ACCENT }} />
                  <div>
                    <strong>Screen Recording</strong> (optional) — Lets Rapto show live window previews in Window Flow and the layout overlay, and match the highlight border to each window&apos;s corners. Without it, Window Flow still works as an app-icon overlay. The images stay in memory on your Mac and are never saved or uploaded.
                  </div>
                </li>
              </ul>

              <InfoBox type="tip">
                When prompted, grant the permissions and restart Rapto if needed. You can always manage permissions in System Settings → Privacy & Security.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3">Disable macOS Window Tiling and Stage Manager</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                macOS Sequoia and later includes built-in window tiling, and macOS also has Stage Manager. Both can conflict with Rapto. If either is on, Rapto tells you during setup and in Settings → General, with a button that opens the right page in System Settings. You can also turn them off yourself:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--foreground-muted)] mb-4">
                <li>Open <strong>System Settings → Desktop & Dock</strong></li>
                <li>Scroll down to the <strong>Windows</strong> section</li>
                <li>Disable these options:</li>
              </ol>
              <ul className="space-y-2 mb-4 ml-6">
                <li className="flex gap-3">
                  <Ban className="w-4 h-4 mt-1 shrink-0" style={{ color: "#FFB800" }} />
                  <span className="text-[var(--foreground-muted)]">Drag windows to left or right edge of screen to tile</span>
                </li>
                <li className="flex gap-3">
                  <Ban className="w-4 h-4 mt-1 shrink-0" style={{ color: "#FFB800" }} />
                  <span className="text-[var(--foreground-muted)]">Drag windows to menu bar to fill screen</span>
                </li>
                <li className="flex gap-3">
                  <Ban className="w-4 h-4 mt-1 shrink-0" style={{ color: "#FFB800" }} />
                  <span className="text-[var(--foreground-muted)]">Hold ⌥ key while dragging windows to tile</span>
                </li>
              </ul>
              <p className="text-[var(--foreground-muted)] mb-4">
                Also turn off <strong>Stage Manager</strong> in System Settings → Desktop &amp; Dock → Desktop &amp; Stage Manager.
              </p>

              <InfoBox type="warning">
                If these options stay on, macOS and Rapto may fight over window positions, and dragged windows can jump around. Rapto shows an orange warning in Settings → General until they&apos;re off. Rapto never changes these settings for you.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-6">Keep Your Desktop Numbers Fixed (Recommended)</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                By default, macOS automatically reorders your desktops based on which one you used most recently — so a desktop you were working on at #5 can suddenly jump to #2 and shift all the numbers in the Desktops Bar. To lock your desktop order permanently:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--foreground-muted)] mb-4">
                <li>Open <strong>System Settings → Desktop &amp; Dock</strong></li>
                <li>Scroll down to the <strong>Mission Control</strong> section</li>
                <li>Turn off <strong>Automatically rearrange Spaces based on most recent use</strong></li>
                <li>Keep <strong>Displays have separate Spaces</strong> turned on if you use multiple displays and want independent desktops and a Desktops Bar on each screen (it&apos;s on by default in macOS; when it is off, macOS shares desktops across displays and Rapto shows one Desktops Bar on your primary display)</li>
              </ol>
              <InfoBox type="tip">
                Rapto never changes macOS system settings for you. Turning this off keeps desktops 1, 2, 3… in a predictable order while you switch or move windows between them.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-6">First Launch</h3>
              <p className="text-[var(--foreground-muted)]">
                After launching, you&apos;ll see the Rapto icon in your menu bar (shown by default on new installations). Click it to switch modes, pick layouts, pause Rapto, open Window Flow, or open Settings. Press <Shortcut keys={["⌃", "⌥", "G"]} /> to open the layout overlay.
              </p>
              <p className="text-[var(--foreground-muted)] mt-4">
                During setup, allow window control and choose how you want to arrange windows with Drag to Snap, Manual, or Auto-tiling. Rapto automatically tunes window limits (2 for compact laptops, 3–4 for larger displays, 5 for wide displays), single-window layouts, and layout menus to your display (tucking ultrawide layouts into an Ultrawide submenu on laptops and standard monitors).
              </p>
              <p className="text-[var(--foreground-muted)] mt-4">
                Before finishing, you can try your chosen mode right away with <strong>Arrange Now</strong> (and one-click <strong>Put Back</strong> to restore your windows), turn on <strong>Launch at Login</strong>, and take a short two-part mouse tour covering your mode, the Desktops Bar, and Window Flow.
              </p>
            </Section>

            {/* Operating Modes */}
            <Section id="modes" title="Operating Modes" icon={Zap}>
              <p className="text-[var(--foreground-muted)] mb-6">
                Rapto offers four different ways to manage your windows. You can choose a different mode for each monitor and each macOS Space.
              </p>

              <div className="space-y-6">
                {/* Manual Mode */}
                <div className="card p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ACCENT }} />
                    <h4 className="font-display text-lg font-semibold">Manual Mode</h4>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Fixed grid for the desktop: windows stay in slots, extras group automatically, and a group indicator lets you switch between them. Pick a layout from the menu bar or the Desktops Bar, or draw one in the overlay, and your windows move into its slots. Want a window in a different slot? Drag it onto another window to group them, or hold Control to swap them (see Window Swap). You can also drop it into an empty slot or use the Swap hotkeys.
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    <strong>Best for:</strong> People who want to choose or design the layout themselves and let Rapto do the arranging.
                  </p>
                </div>

                {/* Auto Tiling */}
                <div className="card p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#00FFE5" }} />
                    <h4 className="font-display text-lg font-semibold">Auto Tiling</h4>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Windows automatically arrange themselves as you open or close them. The layout adapts based on how many windows you have. You can set the maximum number of tiled windows (2-8). When there are more windows than that, the extra ones stack into a group: a window joins the slot of its own app, or the last slot if its app has none. Settings windows and small pop-ups of your apps stay out of the layout.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Windows keep their place. When a window opens or closes, the others move as little as possible, and a new window takes the free spot right away. If the new window switches to a layout with one large slot, like one large and two small, or a large center among four, the new window takes the large slot and the others move to the smaller ones. To rearrange, drag a window onto another one and they swap places. If you drop a window anywhere else, it goes back to its slot. If you resize windows by hand, Rapto keeps those sizes until the number of windows changes.
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    <strong>Best for:</strong> Users who want hands-off window management, similar to i3 or yabai.
                  </p>
                </div>

                {/* Drag to Snap */}
                <div className="card p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#A855F7" }} />
                    <h4 className="font-display text-lg font-semibold">Drag to Snap</h4>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Drag a window and drop it into a zone. A preview appears before you release, showing where the window will go. Each desktop has its own Drag to Snap layout, separate from Manual: choose it by right-clicking the desktop in the Desktops Bar, or in the menu bar menu.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    <strong>Standard Zones</strong> (the default) snap at the screen edges:
                  </p>
                  <ul className="text-[var(--foreground-muted)] mb-3 space-y-1">
                    <li>• <strong>Left or right edge</strong> — half of the screen</li>
                    <li>• <strong>Top edge</strong> — full screen</li>
                    <li>• <strong>Corners</strong> — a quarter of the screen</li>
                    <li>• <strong>Bottom edge</strong> — the left, center or right third, depending on where you drop</li>
                  </ul>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    As soon as you start dragging, a panel with small layouts appears at the top of the screen: halves side by side, halves top and bottom, thirds, two thirds and one third (both ways), quarters, a half with two quarters, and full screen. You can also pin your own custom layouts to this panel in Settings → Behavior or by right-clicking a custom layout in the layout overlay. Drop the window on any part of a layout to put it there.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    <strong>With a layout</strong>, its zones work as in Manual mode: all zones show up while you drag, and the window goes into the zone under the pointer, anywhere on the screen.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Hold <Shortcut keys={["⌥"]} /> while dragging to move the window freely without snapping, with Standard Zones and with a layout. With Standard Zones, the layout panel hides too.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    Drop a window into a zone that already has a snapped window, and they become a group with a badge, just like in Manual mode. Resize one window of the group and the others take the same size. Drag a snapped window away and it gets back its previous size.
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    <strong>Best for:</strong> Users who prefer mouse-based interaction, similar to Rectangle or Magnet.
                  </p>
                </div>

                {/* None */}
                <div className="card p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full bg-white/40" />
                    <h4 className="font-display text-lg font-semibold">None</h4>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-3">
                    No tiling or window management on this desktop — ideal for design tools, video timelines, or games while other Spaces stay tiled.
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    <strong>Best for:</strong> Specific desktops or displays where you want windows to float freely without affecting your other Spaces.
                  </p>
                </div>
              </div>

              <InfoBox type="info">
                Change modes from the menu bar icon, the Desktops Bar, or Settings. Each monitor and Space can have its own mode.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-8">Hints While You Drag</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                While you drag a window, the highlighted slot or zone says what will happen when you let go (Move here, Swap, Snap here, Groups with…) and which key changes it. Press or release Control or Shift while holding the window and the preview changes right away, without moving the mouse. A key&apos;s hint goes away after you have used that key ten times.
              </p>
              <p className="text-[var(--foreground-muted)]">
                Short contextual tips appear under the Desktops Bar when they are useful — such as when you use window groups, Focus Mode, snap-back in Manual or Auto-tiling, add a second desktop, have many windows open, or are ready for Workspaces — and step aside once you use the feature. Click a tip to dismiss it, or turn tips off and bring them back in Settings → Guide.
              </p>
            </Section>

            {/* Desktops Bar */}
            <Section id="desktops-bar" title="Desktops Bar" icon={PanelTop}>
              <p className="text-[var(--foreground-muted)] mb-6">
                The Desktops Bar sits in the middle of the menu bar. It shows your desktops by number, with an icon for each app open on that desktop. Turn it on or off in Settings → General → Menu Bar.
              </p>

              <InfoBox type="info">
                The Desktops Bar works on macOS 26 and later. With <strong>Displays have separate Spaces</strong> turned on in <strong>System Settings → Desktop &amp; Dock → Mission Control</strong> (the macOS default), each display gets its own desktops and its own Desktops Bar. When it is turned off, Rapto shows one Desktops Bar on your primary display for the shared desktops.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-8">Switching Desktops</h3>
              <p className="text-[var(--foreground-muted)] mb-6">
                Click a number to go straight to that desktop, with no slide animation. Click an app icon to open that app on its desktop.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3">Desktop Order</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                By default, macOS moves the desktop you used last next to the one you are on. For example, after you open a notification that takes you to desktop 1, the desktop you just left can become desktop 2, and the others shift to the right. The Desktops Bar shows the order macOS uses, so the numbers change too. Each desktop keeps its mode and layout wherever it moves.
              </p>
              <InfoBox type="tip">
                To keep your desktops in a fixed order, turn off &quot;Automatically rearrange Spaces based on most recent use&quot; in System Settings → Desktop &amp; Dock → Mission Control.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-8">Bar Style</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                Choose how the bar looks with <strong>Style</strong> in Settings → Appearance → Desktops Bar:
              </p>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-3">
                <li>• <strong>Dark</strong> — A dark pill on any wallpaper (the default)</li>
                <li>• <strong>Glass</strong> — A see-through pill that goes light or dark with the menu bar</li>
                <li>• <strong>Plain</strong> — No pill. Your desktops look like the other items in the menu bar</li>
              </ul>
              <p className="text-[var(--foreground-muted)] mb-3">
                On a screen with a notch, the bar always uses the Dark style.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3 mt-8">Moving Windows Between Desktops</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                Drag an app icon onto another desktop number to move that app&apos;s window there. You stay on the desktop you were on. In some cases, such as when an app has several windows open, you may briefly see the other desktop even if you choose to stay on your current one.
              </p>
              <p className="text-[var(--foreground-muted)] mb-3">
                You can also use the keyboard: <Shortcut keys={["⌃", "⌥", "⇧", "← / →"]} /> sends the active window to the previous or next desktop, and <Shortcut keys={["⌃", "⌥", "⇧", "1-9"]} /> sends it straight to that desktop (see <a href="#keyboard" style={{ color: ACCENT }}>Keyboard Shortcuts</a>). It works with desktops on the same display. If there is no such desktop, you hear a beep.
              </p>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-3">
                <li>• Hold <Shortcut keys={["⌥"]} /> as you drop the icon to switch to that desktop along with the window.</li>
                <li>• To make going along the default, turn on <strong>Go With Moved Window</strong> in Settings → General → Menu Bar. Then <Shortcut keys={["⌥"]} /> keeps you where you are. The keyboard shortcuts follow this setting too, even when the Desktops Bar is hidden.</li>
                <li>• On a Manual desktop, a window that comes back snaps into the slot it had before, or into a free one. The other windows stay where they are.</li>
                <li>• A window that arrives on a Manual desktop for the first time takes an empty slot when there is one.</li>
                <li>• While you drag an icon, a hint under the bar says where the window will go and what holding <Shortcut keys={["⌥"]} /> does.</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-3">Window Flow Button</h3>
              <p className="text-[var(--foreground-muted)] mb-6">
                Click the circular <strong>Window Flow</strong> button on the left of each display&apos;s bar to open Window Flow for that display in one click — no shortcut needed.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3">Adding a Desktop</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                Click the <strong>+</strong> button at the end of the bar to add a desktop. Drop an app icon on <strong>+</strong> to add a desktop and move that app&apos;s window onto it.
              </p>
              <InfoBox type="tip">
                Mission Control opens for a moment while the desktop is added, then closes by itself.
              </InfoBox>

              <h3 className="font-display text-xl font-semibold mb-3 mt-8">Desktop Menu</h3>
              <p className="text-[var(--foreground-muted)] mb-6">
                Right-click a desktop to choose its mode (Manual, Auto Tiling, Drag to Snap or None) and layout, open Window Flow or the layout overlay, restore the layout, pause or resume Rapto, or open Settings. On new installations, the Rapto menu bar icon is shown by default alongside the Desktops Bar (existing setups keep their prior setting). You can hide or show the icon anytime in Settings → General → Menu Bar.
              </p>
              <p className="text-[var(--foreground-muted)] mb-6">
                Right-click an app icon in the bar to get a submenu with the app&apos;s name. <strong>Always Ignore</strong> keeps Rapto away from that app&apos;s windows, and <strong>Pause Shortcuts</strong> turns off Rapto&apos;s shortcuts while the app is in front. Both take effect right away. The same submenu for the app in front is in the menu bar icon under Quick Actions.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3">Notched Screens &amp; Auto-Hide</h3>
              <p className="text-[var(--foreground-muted)] mb-3">
                On a screen with a notch, the bar stays hidden. Point at the notch and it drops down below it. Move away and it hides again. It also shows for a moment when you switch desktops. On a new setup, a brief upward hint points to the hidden bar under the notch and disappears as soon as you reveal it. Choose how it appears with <strong>Show Desktops Bar</strong> in Settings → General → Menu Bar:
              </p>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Always On</strong> — Always shown. On screens with a notch it sits just below the menu bar</li>
                <li>• <strong>Auto-Hide</strong> — Shows a compact current-desktop badge in the menu bar (or uses the notch); point at the open menu bar space or the notch to reveal the full bar below</li>
                <li>• <strong>Automatic</strong> (the default) — Sits in the menu bar when there is room, and automatically switches to Auto-Hide below it on notched screens or whenever space gets tight</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-3">Multiple Monitors</h3>
              <p className="text-[var(--foreground-muted)]">
                When “Displays have separate Spaces” is on, each display gets its own bar with its own desktops. When it is off, one bar appears on your primary display.
              </p>
            </Section>

            {/* Keyboard Shortcuts */}
            <Section id="keyboard" title="Keyboard Shortcuts" icon={Keyboard}>
              <p className="text-[var(--foreground-muted)] mb-6">
                Rapto is designed for keyboard-first usage. Choose between two presets or customize every shortcut in Settings.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">Hotkey Presets</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Rapto offers two built-in presets. Switch between them in Settings → Shortcuts.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="card p-4">
                  <h4 className="font-semibold mb-2" style={{ color: ACCENT }}>Rapto Style</h4>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    Arrow-based navigation. Intuitive for most users. Uses <Shortcut keys={["⌃", "⌥"]} /> as base modifier.
                  </p>
                </div>
                <div className="card p-4">
                  <h4 className="font-semibold mb-2" style={{ color: "#00FFE5" }}>Vim Style</h4>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    HJKL navigation. Familiar for Vim/i3/yabai users. Uses <Shortcut keys={["⌥"]} /> as base modifier.
                  </p>
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Core Shortcuts (Rapto Style)</h3>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Open/Close Overlay</span>
                  <Shortcut keys={["⌃", "⌥", "G"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Window Flow</span>
                  <Shortcut keys={["⌃", "⌥", "S"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Window Switcher</span>
                  <Shortcut keys={["⌃", "⌥", "W"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Focus Window (expand/restore)</span>
                  <Shortcut keys={["⌃", "⌥", "F"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Toggle Floating Window</span>
                  <Shortcut keys={["⌃", "⌥", "T"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Restore Layout</span>
                  <Shortcut keys={["⌃", "⌥", "R"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Cycle Window Group</span>
                  <Shortcut keys={["⌃", "Tab"]} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Window Navigation</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Move focus between tiled windows:
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Focus Left / Right / Up / Down</span>
                  <Shortcut keys={["⌃", "⌥", "Arrow"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Swap Left / Right / Up / Down</span>
                  <Shortcut keys={["⌃", "⇧", "Arrow"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Move to Slot Left / Right / Up / Down</span>
                  <Shortcut keys={["⌥", "⇧", "Arrow"]} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Window Resize</h3>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Shrink / Grow Width</span>
                  <Shortcut keys={["⌃", "⌥", "H / L"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Shrink / Grow Height</span>
                  <Shortcut keys={["⌃", "⌥", "K / J"]} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Focus Slots</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Jump directly to a window in a specific slot:
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Focus Slot 1-9</span>
                  <Shortcut keys={["⌃", "⇧", "1-9"]} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Multi-Monitor</h3>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Move Window to Left Monitor</span>
                  <Shortcut keys={["⌃", "⌥", "⌘", "←"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Move Window to Right Monitor</span>
                  <Shortcut keys={["⌃", "⌥", "⌘", "→"]} />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Move Window to Desktop</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Send the active window to another desktop on the same display:
              </p>
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Move to Previous / Next Desktop</span>
                  <Shortcut keys={["⌃", "⌥", "⇧", "← / →"]} />
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Move to Desktop 1-9</span>
                  <Shortcut keys={["⌃", "⌥", "⇧", "1-9"]} />
                </div>
              </div>
              <p className="text-[var(--foreground-muted)] mb-8 text-sm">
                In Vim Style, previous and next use the same keys, and desktops 1-9 are <Shortcut keys={["⌃", "⌥", "1-9"]} />. Change them in Settings → Shortcuts → Move Window to Desktop.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">Mode Switching</h3>
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between py-2 border-b border-[var(--card-border)]">
                  <span>Cycle Layout Mode</span>
                  <Shortcut keys={["⌃", "⌥", "M"]} />
                </div>
              </div>
              <p className="text-[var(--foreground-muted)] mb-4 text-sm">
                Cycles through operating modes. You can also switch modes from the menu bar icon.
              </p>

              <InfoBox type="tip">
                All shortcuts can be customized in Settings → Shortcuts. You can also pause shortcuts in specific apps with Passthrough Apps in Settings → Apps.
              </InfoBox>
            </Section>

            {/* Layouts */}
            <Section id="templates" title="Layouts" icon={Grid3X3}>
              <p className="text-[var(--foreground-muted)] mb-6">
                Layouts define how your screen is divided into zones. Rapto comes with built-in layouts and lets you create your own.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">Built-in Layouts</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {[
                  { name: "Full", desc: "Single window fullscreen" },
                  { name: "Halves Vertical", desc: "Two equal columns" },
                  { name: "Halves Horizontal", desc: "Two equal rows" },
                  { name: "Thirds", desc: "Three equal columns" },
                  { name: "Quarters", desc: "Four equal quadrants" },
                  { name: "1+2 Left", desc: "Large left, two stacked right" },
                  { name: "1+2 Right", desc: "Two stacked left, large right" },
                  { name: "Center Focus", desc: "Centered main window" },
                  { name: "Center Wide", desc: "Wide center with narrow side columns" },
                ].map((layout) => (
                  <div key={layout.name} className="card p-4">
                    <h4 className="font-semibold mb-1">{layout.name}</h4>
                    <p className="text-xs text-[var(--foreground-muted)]">{layout.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[var(--foreground-muted)] mb-8">
                …and 4 more, including 4 Columns, Center + Left Split, Center + Right Split and Center + Split Sides.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">Creating Custom Layouts</h3>
              <p className="font-semibold mb-2">Draw it in the overlay</p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--foreground-muted)] mb-4">
                <li>Open the overlay (press <Shortcut keys={["⌃", "⌥", "G"]} />)</li>
                <li>Click the &quot;Custom&quot; button in the layout picker</li>
                <li>Resize or move the draft box to place a zone — edges snap to neighboring zones, screen edges, and 1/2, 1/3, and 1/4 guides (hold Option to place freely). Confirm to place it, then click + Add Zone or any empty area to add another</li>
                <li>Click a zone you already placed to move, resize, or split it in half vertically or horizontally in one click. Double-click a zone to delete it</li>
                <li>Or click <strong>Use Open Windows</strong> to make a zone from each window open on that display</li>
                <li>Name your layout and click <strong>Save Layout</strong>. A note next to the button tells you what is still missing. Windows fill the zones in order: 1, 2, 3</li>
              </ol>

              <p className="font-semibold mb-2">Or arrange real windows first</p>
              <ol className="list-decimal list-inside space-y-2 text-[var(--foreground-muted)] mb-4">
                <li>Place and size your windows on the display the way you want them</li>
                <li>Right-click that display&apos;s desktop in the Desktops Bar (or open the Rapto menu) and choose <strong>Create Layout from Windows</strong></li>
                <li>Name it, or keep the suggested &quot;Layout&quot; with the date and time. Each window on that display becomes a zone, and the new layout appears in the layout picker</li>
              </ol>
              <p className="text-[var(--foreground-muted)] mb-4">
                Only the places are saved, not the windows or apps. To bring back the apps themselves, use Workspaces.
              </p>

              <InfoBox type="info">
                Custom layouts are saved automatically and appear alongside built-in layouts. You can rename or delete them from the layout picker. Don&apos;t need a built-in layout? Point at it in the layout picker and click <strong>Hide</strong>. Hidden layouts wait at the end of the picker, where <strong>Unhide</strong> brings them back.
              </InfoBox>
            </Section>

            {/* Features */}
            <Section id="features" title="Features" icon={LayoutGrid}>
              <div className="space-y-8">
                {/* Window Flow */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Window Flow</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Click the circular <strong>Window Flow</strong> button on the left of the Desktops Bar, choose <strong>Open Window Flow</strong> from the menu, or press <Shortcut keys={["⌃", "⌥", "S"]} /> (<Shortcut keys={["⌥", "S"]} /> in Vim Style) to open a 3D strip of every window across all desktops on your active display. Scroll with your trackpad, mouse wheel, arrow keys, or press <Shortcut keys={["1-9"]} /> to jump to a card, then press <Shortcut keys={["Return"]} /> (or click) to switch to it, or <Shortcut keys={["Esc"]} /> to close.
                  </p>
                  <ul className="space-y-1 text-[var(--foreground-muted)] mb-2">
                    <li>• <strong>Smart order.</strong> Your current window opens in the center, your previous window sits right next to it for quick back-and-forth switching, and your most frequently used windows follow close behind.</li>
                    <li>• <strong>Four backdrop themes.</strong> Press <Shortcut keys={["B"]} /> while Window Flow is open to switch between <strong>Sky · Azure</strong>, <strong>Sky · Dusk</strong>, <strong>Sky · Night</strong>, and <strong>Glass</strong>. Your choice is remembered across restarts.</li>
                    <li>• <strong>Works without Screen Recording.</strong> If Screen Recording permission is off, Window Flow still opens as a clean app-icon overlay with window titles and a shortcut to System Settings if you want live previews later.</li>
                  </ul>
                  <p className="text-[var(--foreground-muted)]">
                    Change the shortcut to any key combination in Settings → Shortcuts → Window Focus.
                  </p>
                </div>

                {/* Window Switcher */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Search className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Window Switcher</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Press <Shortcut keys={["⌃", "⌥", "W"]} /> (<Shortcut keys={["⌥", "W"]} /> in Vim Style) to open a search box with every open window on every desktop and display, the most recently used at the top. Start typing and the list narrows with each letter.
                  </p>
                  <ul className="space-y-1 text-[var(--foreground-muted)] mb-2">
                    <li>• <strong>One letter is enough.</strong> Type <strong>t</strong> to see Telegram, Terminal and any window whose title has a word starting with T. App names come first, then window titles.</li>
                    <li>• <strong>Shortcuts for long names.</strong> <strong>tg</strong> finds Telegram, <strong>vsc</strong> finds Visual Studio Code.</li>
                    <li>• <strong>Pick a window</strong> with <Shortcut keys={["↑ / ↓"]} /> or <Shortcut keys={["Tab"]} /> and press <Shortcut keys={["Return"]} />, press <Shortcut keys={["⌘", "1-9"]} /> for that row, or click it.</li>
                    <li>• <strong>Back to the last window:</strong> right after opening, the previous window is already selected, so <Shortcut keys={["Return"]} /> takes you back to it.</li>
                    <li>• If the window is on another desktop, Rapto switches there for you. <Shortcut keys={["Esc"]} /> closes the search.</li>
                  </ul>
                  <p className="text-[var(--foreground-muted)]">
                    Change the shortcut to any key combination you like in Settings → Shortcuts → Window Focus. Minimized windows and windows of hidden apps are not listed.
                  </p>
                </div>

                {/* Workspaces */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Workspaces</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    A workspace remembers the apps you use for one task and where each window goes, on every display. Arrange them once, save, and bring the whole set back whenever you need it.
                  </p>
                  <ul className="space-y-1 text-[var(--foreground-muted)] mb-2">
                    <li>• <strong>Save:</strong> right-click the desktop in the desktops bar and choose <strong>Workspaces → Save as Workspace…</strong>, then give it a name like “Work”. Saving again with the same name replaces it.</li>
                    <li>• <strong>Open:</strong> pick the workspace in the same menu. Apps that are closed are launched, and every window moves into its place, minimized ones too. A desktop in a layout switches to Manual mode with that layout.</li>
                    <li>• <strong>Open in New Desktop</strong> creates a fresh desktop and opens the workspace there. If the desktop you are on already has other windows, Rapto asks whether to open the workspace in a new desktop instead, separately for each display.</li>
                    <li>• <strong>Close Workspace</strong> closes all of its windows at once, even on another desktop, so you can move on to the next task. Unsaved work asks to be saved first.</li>
                    <li>• <strong>A display is missing?</strong> If a workspace was saved with a display that is not connected now, Rapto asks whether to open those apps on the display you have or to leave them out.</li>
                  </ul>
                  <p className="text-[var(--foreground-muted)]">
                    Rename, delete and open workspaces in Settings → Workspaces or from the Rapto menu. Apps that already have windows on another desktop stay there, and apps open with their usual window: tabs and documents are not reopened.
                  </p>
                </div>

                {/* Multi-Monitor */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Monitor className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Multi-Monitor Support</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Each monitor can have its own layout and operating mode. Windows can be moved between monitors using <Shortcut keys={["⌃", "⌥", "⌘", "← / →"]} /> or by dragging.
                  </p>
                  <p className="text-[var(--foreground-muted)]">
                    Per-monitor settings are saved automatically and restored when you reconnect displays. If you change the screen resolution or the Dock&apos;s size, your windows move to their places on the new size by themselves.
                  </p>
                </div>

                {/* Window Groups */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Layers className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Window Groups</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Place multiple windows in the same zone. They stack on top of each other, and you can cycle through them with a keyboard shortcut. Great for keeping related windows together. Groups work in every mode. In Manual mode, place windows in one slot. In Drag to Snap, drop a window into a zone that already has one. In Auto Tiling, windows beyond the maximum join the slot of their app, or the last slot.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    A zone with stacked windows shows a floating group badge with one icon for each window — horizontally in a top corner or vertically along the left or right edge (configure <strong>Indicator Orientation</strong> and <strong>Indicator Position</strong> in Settings → Behavior).
                  </p>
                  <ul className="space-y-1 text-[var(--foreground-muted)]">
                    <li>• <strong>Click an icon</strong> to switch straight to that window. Icons stay in place and the active one is highlighted.</li>
                    <li>• <strong>Scroll over the badge</strong> to move through the windows: up goes to the window on the left, down to the one on the right. Turn this off with <strong>Scroll to Cycle</strong> in Settings → Behavior.</li>
                    <li>• <strong>Drag the badge aside</strong> if it covers buttons in your window. It slides back to its spot a couple of seconds after you move the pointer away.</li>
                    <li>• To hide all badges at once, use the <strong>Toggle Group Indicators</strong> shortcut in Settings → Shortcuts.</li>
                  </ul>
                </div>

                {/* Window Swap */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <ArrowLeftRight className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Window Swap</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)]">
                    Instantly swap the positions of two windows. Use the keyboard shortcut, or drag one window onto another while holding Control. In Settings → Behavior → Dragging Windows you can choose Swap by default; then hold Shift to move and group instead. In Auto Tiling, just drop one window onto another.
                  </p>
                </div>

                {/* Focus Window */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Maximize2 className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Focus Window</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Temporarily expand any window to fullscreen (or a custom focus zone) with a single shortcut. Press again to return to the original position.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    In Auto Tiling, opening or closing a window ends focus mode and puts the window back in its spot. Switching desktops and coming back keeps it as you left it.
                  </p>
                  <p className="text-[var(--foreground-muted)]">
                    <strong>Mouse shortcut:</strong> Hold <Shortcut keys={["⌥"]} /> and double-click any window to toggle focus mode. The modifier key can be changed in Settings.
                  </p>
                </div>

                {/* Snap Back */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Undo2 className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Snap Back & Restore Layout</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    <strong>Snap Back:</strong> If you accidentally move a tiled window, it automatically returns to its assigned zone. This keeps your layout intact without manual correction.
                  </p>
                  <p className="text-[var(--foreground-muted)]">
                    <strong>Restore Layout:</strong> Press <Shortcut keys={["⌃", "⌥", "R"]} /> to restore all windows to their saved positions. Useful after major layout disruptions.
                  </p>
                </div>

                {/* Resize Adjacent */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <MoveHorizontal className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Resize Adjacent</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    In Manual mode, drag the edge of a window and its neighbors follow as you drag, filling the space. No overlaps.
                  </p>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    The resize shortcuts do the same from the keyboard: they move the border the window shares with its neighbor, and a window at the edge of the screen resizes from its other side.
                  </p>
                  <ul className="space-y-1 text-[var(--foreground-muted)]">
                    <li>• <strong>The whole slot resizes</strong>, including the windows of a group hidden behind the front one.</li>
                    <li>• <strong>Spacing stays the same</strong>: the gap between windows is kept, including the spacing drawn in your own layouts.</li>
                    <li>• <strong>Windows don&apos;t get smaller than their app allows.</strong> Some apps have a minimum window size. When a window in a slot, or any window of its group, reaches it, the edge stops there. The first time, the edge goes back to where the window fits when you let go; after that it stops right at that size. This works both horizontally and vertically.</li>
                  </ul>
                </div>

                {/* Floating Windows */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <PinOff className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Floating Windows</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)] mb-2">
                    Exclude specific windows from tiling. They&apos;ll float freely above your tiled layout and stay on top. Toggle with keyboard shortcut <Shortcut keys={["⌃", "⌥", "T"]} />. In Auto Tiling, the other windows fill its space right away. Turn floating off and, if no window was opened or closed in the meantime, every window goes back to where it was.
                  </p>
                  <p className="text-[var(--foreground-muted)]">
                    <strong>Mouse shortcut:</strong> Hold <Shortcut keys={["⌥", "⌘"]} /> and double-click any window to toggle floating mode. This feature can be enabled in Settings → Behavior → Floating Windows.
                  </p>
                </div>

                {/* Per-Space Layouts */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <LayoutGrid className="w-5 h-5" style={{ color: ACCENT }} />
                    <h3 className="font-display text-xl font-semibold">Per-Space Layouts</h3>
                  </div>
                  <p className="text-[var(--foreground-muted)]">
                    Each macOS Space can have its own layout. Switch between Spaces and Rapto remembers which layout you were using. Great for separating work contexts.
                  </p>
                </div>
              </div>
            </Section>

            {/* CLI & Automation */}
            <Section id="cli" title="CLI & Automation" icon={Terminal}>
              <p className="text-[var(--foreground-muted)] mb-6">
                Control Rapto directly from Terminal, shell scripts, AI coding agents (Claude Code, Codex, Antigravity, Cursor), Apple Shortcuts, Stream Deck, BetterTouchTool, Alfred, or skhd — with no extra Automation permission prompts and without leaving Rapto&apos;s native interface.
              </p>

              <h3 className="font-display text-xl font-semibold mb-3">Install the <code className="text-[var(--accent)]">rapto</code> Command</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Homebrew:</strong> Installing with <code className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--card-border)] text-xs text-[var(--foreground)]">brew install --cask levkadev/tap/rapto</code> links the <code className="text-[var(--foreground)]">rapto</code> command automatically.</li>
                <li>• <strong>DMG / Sparkle updates:</strong> Open <strong>Settings → General → Command Line Tool</strong> and click <strong>Install…</strong> (or <strong>Uninstall</strong> anytime). The tool lives inside <code className="text-[var(--foreground)]">Rapto.app</code>, so it updates automatically with every new release.</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-3">Common CLI Commands</h3>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-5 mb-6 overflow-x-auto">
                <CommandExamples>{`# Inspect displays, desktops, open windows, and active slots (add --json for scripts)
rapto status [--json]
rapto doctor [--json]
rapto windows [--json]
rapto slots [--json]
rapto layouts [--json]
rapto workspaces [--json]

# Switch desktops and move or focus any app by name (even on another desktop)
rapto space <number|next|prev>
rapto move-to-space 4 --app Slack --stay        # or --follow, or --window <id>
rapto focus --app Spotify                       # or window-id, left/right/up/down, slot 1-9

# Modes, layouts, workspaces, and numbered slots (Manual, Auto Tiling, Drag to Snap)
rapto mode <manual|auto|snap|off|cycle>
rapto layout <name|id|restore>
rapto workspace <name|id>
rapto move slot 2 --app Slack                   # or move <left|right|up|down>
rapto swap slot 1 3                             # or swap slot 1 [--app Terminal], or <dir>
rapto group <next|prev>

# Window & app controls
rapto float
rapto focus-mode
rapto flow
rapto overlay
rapto indicators
rapto pause [--toggle]
rapto resume

# Settings & dotfiles (Git-friendly JSON backup)
rapto config export [path]
rapto config import <path>`}</CommandExamples>
              </div>

              <h3 className="font-display text-xl font-semibold mb-3"><code className="text-[var(--accent)]">rapto://</code> Links</h3>
              <p className="text-[var(--foreground-muted)] mb-4">
                Every control command also works as a <code className="text-[var(--foreground)]">rapto://</code> URL for Apple Shortcuts, Stream Deck, BetterTouchTool, and Alfred:
              </p>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-5 mb-4 overflow-x-auto">
                <CommandExamples>{`rapto://mode/auto
rapto://layout/restore
rapto://workspace/Work
rapto://space/2
rapto://move-to-space/4?app=Slack&follow=false
rapto://move/slot/2?app=Slack
rapto://swap/slot/1/3
rapto://focus?app=Spotify
rapto://float
rapto://flow
rapto://pause?toggle=1`}</CommandExamples>
              </div>
              <p className="text-sm text-[var(--foreground-muted)]">
                For safety, importing or exporting settings files is only available from the command line (<code className="text-[var(--foreground)]">rapto config export / import</code>) and is blocked from external <code className="text-[var(--foreground)]">rapto://</code> links. Existing AppleScript commands and the official Raycast extension continue to work unchanged.
              </p>
            </Section>

            {/* Settings */}
            <Section id="settings" title="Settings" icon={Settings}>
              <p className="text-[var(--foreground-muted)] mb-6">
                Access Settings from the menu bar icon → Settings, by right-clicking a desktop in the Desktops Bar, or press <Shortcut keys={["⌘", ","]} /> when the overlay is open. Press <Shortcut keys={["⌘", "F"]} /> in Settings to search across every tab.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">Guide</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Starter Profiles</strong> — Apply Drag to Snap, Manual or Auto-tiling with recommended defaults in one click</li>
                <li>• <strong>Fine-Tune for Your Mac</strong> — A four-step checklist: app rules, displays and new desktops, gaps, Launch at Login</li>
                <li>• <strong>Layout for New Desktops</strong> — Shown when the default mode for new desktops is Manual or Drag to Snap. New desktops start with this layout. It is the same setting as in General</li>
                <li>• <strong>Smart App Scanner</strong> — Finds the terminals, editors and virtual machines installed on your Mac and offers to pause Rapto&apos;s shortcuts in them. It can also suggest chat and media apps to leave untiled</li>
                <li>• <strong>Essential Gestures & Shortcuts</strong> — The keys and gestures for your current setup</li>
                <li>• <strong>Show In-Action Hints</strong> — Turn the hints and tips on or off. <strong>Show Hints Again</strong> brings back the ones you have already seen</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">General</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Launch at Login</strong> — Start Rapto automatically when you log in</li>
                <li>• <strong>Desktops Bar</strong> — Show your desktops and their apps in the menu bar</li>
                <li>• <strong>Show Desktops Bar</strong> — Always On, Auto-Hide or Automatic (see <a href="#desktops-bar" style={{ color: ACCENT }}>Desktops Bar</a>)</li>
                <li>• <strong>Menu Bar Icon</strong> — Show the Rapto icon in the menu bar alongside the Desktops Bar (on by default for new installations). Click it to switch modes, choose layouts, open Window Flow, or choose <strong>Pause Rapto / Resume Rapto</strong> to temporarily suspend window management without losing your layouts</li>
                <li>• <strong>Go With Moved Window</strong> — Go to the desktop you move a window to, by dragging or with a shortcut. Hold Option while dragging to do the opposite</li>
                <li>• <strong>Settings File</strong> — <strong>Export…</strong> saves your settings, shortcuts, layouts and workspaces to one file. <strong>Import…</strong> loads them back, on this Mac or another one, and restarts Rapto. Your current settings are kept as a backup, which <strong>Show Backups</strong> opens. On another Mac, choose a layout for each desktop after the import</li>
                <li>• <strong>Command Line Tool</strong> — Install or remove the <code className="text-[var(--foreground)]">rapto</code> command-line tool in one click so you can control Rapto from Terminal, scripts, and AI coding agents. Homebrew installs link <code className="text-[var(--foreground)]">rapto</code> automatically, and updates stay in sync with the app</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">Apps</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Ignored Apps</strong> — Apps that are never managed by Rapto (e.g., system dialogs, utilities)</li>
                <li>• <strong>Passthrough Apps</strong> — Apps where Rapto&apos;s shortcuts are disabled (e.g., games, virtual machines)</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">Shortcuts</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Preset</strong> — Choose between Rapto Style (arrows) or Vim Style (HJKL)</li>
                <li>• <strong>Custom Bindings</strong> — Override any shortcut with your preferred key combination. Any key works, including F1–F12 (these can be used on their own, without a modifier) and keypad keys, on any keyboard layout</li>
                <li>• <strong>Focus Slots 1-9</strong> — Quickly jump to windows in specific grid positions</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">Behavior</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Dragging Windows</strong> — What a plain drag onto another slot does: move and group (hold Control to swap), swap (hold Shift to move and group), or nothing without a key</li>
                <li>• <strong>Window Grouping</strong> — Turn groups on or off, group windows of the same app automatically, Scroll to Cycle, and the size, orientation (horizontal or vertical), and side of the group badge</li>
                <li>• <strong>Focus Mode</strong> — Enable/disable the focus window feature</li>
                <li>• <strong>Focus Area</strong> — Full screen, or a custom Focus Zone that you set in the overlay</li>
                <li>• <strong>Double-click Activation</strong> — Hold a modifier key (Option by default) and double-click a window to focus it. The key can be changed</li>
                <li>• <strong>Floating Windows</strong> — Enable Option+Command+double-click to toggle floating windows. The key can be changed</li>
                <li>• <strong>Manual Mode</strong> — Minimize Others and Snap Back</li>
                <li>• <strong>Drag to Snap Top Bar</strong> — Choose which of your custom layouts appear in the layout panel at the top of the screen while dragging a window</li>
                <li>• <strong>Auto-tiling</strong> — The layout for each number of windows and the maximum number of tiled windows (2-8), also per display</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">Appearance</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Visual Style</strong> — Choose between <strong>macOS</strong> (default, native Liquid Glass across Settings, snap zones, and floating panels) and <strong>Neumorphic</strong> (Rapto&apos;s sculpted matte look across the whole app)</li>
                <li>• <strong>Settings Window</strong> — System, Light or Dark appearance for the Settings window. System follows your Mac</li>
                <li>• <strong>Desktops Bar Style</strong> — Dark, Glass or Plain (see <a href="#desktops-bar" style={{ color: ACCENT }}>Desktops Bar</a>)</li>
                <li>• <strong>Highlight Active Window</strong> — Show a colored border around the focused window. The border hides while you resize a window and comes back when you let go</li>
                <li>• <strong>Border Color</strong> — The color of the border around the focused window. The current desktop in the Desktops Bar is outlined in the same color</li>
                <li>• <strong>Border Width</strong> — 1 to 4 pixels</li>
                <li>• <strong>Hide in Drag to Snap</strong> — No border on desktops in Drag to Snap mode</li>
                <li>• <strong>Window Gap</strong> — Space between tiled windows (0–24 pixels, 4 by default)</li>
                <li>• <strong>Screen Edge Gap</strong> — Space from screen edges (0–24 pixels, 4 by default)</li>
                <li>• <strong>Live Preview</strong> — A small picture of your windows shows the gaps and the border as you change them</li>
              </ul>

              <h3 className="font-display text-xl font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-[var(--foreground-muted)] mb-6">
                <li>• <strong>Source Code</strong> — <strong>View on GitHub</strong> opens the repository. <strong>Star on GitHub</strong> helps other people find Rapto</li>
                <li>• <strong>Acknowledgements</strong> — The work Rapto builds on, and its license</li>
                <li>• <strong>Report a Problem</strong> — <strong>On GitHub</strong> or <strong>By Email</strong>. Opens a report with your versions and setup filled in. Nothing is sent until you send it</li>
                <li>• <strong>Debug Logging</strong> — Writes detailed logs on your Mac to help find a problem. <strong>Open Folder</strong> shows the log files, <strong>Clear</strong> deletes them</li>
                <li>• <strong>Onboarding</strong> — <strong>Show Onboarding</strong> opens the setup guide again</li>
              </ul>

              <InfoBox type="tip">
                Most settings take effect immediately. Some (like permissions) may require restarting Rapto.
              </InfoBox>
            </Section>

            {/* Troubleshooting */}
            <Section id="troubleshooting" title="Troubleshooting" icon={ShieldCheck}>
              <div className="space-y-6">
                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">Rapto doesn&apos;t move my windows</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Open Rapto Settings and check window control. If you see a warning, click Open System Settings to review access.
                  </p>
                  <p className="text-[var(--foreground-muted)] text-sm mt-2">
                    On macOS 27.3 and later, check System &amp; App Protection Override. If you chose “Choose Apps”, make sure the app you want to manage is on the list (set it to “Always” for Auto Tiling) — and note that switching desktops requires “Override System Protections”. On earlier versions, check Accessibility.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">The overlay doesn&apos;t open</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    On an Auto-tiling desktop Rapto picks the layout itself, so the overlay shortcut shows a notice instead. Switch that desktop to Manual to choose a layout.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">An app stopped responding</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Rapto keeps working. It tells you which app is not responding, skips that app&apos;s windows, and dims its icon in the group badge and the Desktops Bar. When the app answers again, its windows go back to their slots.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">Window previews aren&apos;t showing</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Grant Screen Recording permission in System Settings → Privacy & Security → Screen Recording. Restart Rapto after granting permission.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">Hotkeys don&apos;t work in a specific app</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Some apps (like games or VMs) capture all keyboard input. Add them to the &quot;Passthrough Apps&quot; list in Settings → Apps to prevent conflicts.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">Windows jump around when switching Spaces</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Update to Rapto 6.0 or later. Windows on other desktops are no longer resized or pulled into the current layout when you switch desktops. If it still happens, report it from Settings → About → Troubleshooting.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">Windows jump when I drag them</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    macOS window tiling and Stage Manager can fight with Rapto. If either is on, Settings → General shows an orange warning. Click Open Settings… and turn off the switches it lists in System Settings → Desktop &amp; Dock → Windows, and Stage Manager in Desktop &amp; Stage Manager.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">The Desktops Bar doesn&apos;t appear</h4>
                  <ul className="space-y-1.5 text-[var(--foreground-muted)] text-sm">
                    <li>• Check that <strong>Desktops Bar</strong> is turned on in <strong>Settings → General → Menu Bar</strong>.</li>
                    <li>• On multiple displays, if the bar only appears on your primary display, check that <strong>Displays have separate Spaces</strong> is on in <strong>System Settings → Desktop &amp; Dock → Mission Control</strong> (on by default in macOS; log out and back in if you change it).</li>
                    <li>• On a MacBook with a notch, point at the notch to reveal it. On other displays in <strong>Auto-Hide</strong> (or when <strong>Automatic</strong> tucks it away to avoid overlapping menu bar icons), point at the compact desktop badge or open menu bar space — or switch to <strong>Always On</strong>.</li>
                  </ul>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">{windowReopenFAQ.q}</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    {windowReopenFAQ.a}
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">My desktops changed their order</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    macOS does this, not Rapto: it moves recently used desktops closer to the one you are on. Turn off &quot;Automatically rearrange Spaces based on most recent use&quot; in System Settings → Desktop &amp; Dock → Mission Control. Rapto keeps each desktop&apos;s mode and layout either way.
                  </p>
                </div>

                <div className="card p-5">
                  <h4 className="font-display font-semibold mb-2">How do I report a bug?</h4>
                  <p className="text-[var(--foreground-muted)] text-sm">
                    Open Settings → About → Troubleshooting and, next to <strong>Report a Problem</strong>, click <strong>On GitHub</strong> or <strong>By Email</strong>. Rapto opens a report with your Rapto and macOS versions, displays, desktops and modes filled in. Nothing is sent until you send it. If the problem is hard to describe, turn on <strong>Debug Logging</strong> first, repeat the problem, then click <strong>Open Folder</strong> next to Log Files and attach the log.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl text-center" style={{ backgroundColor: `${ACCENT}10`, border: `1px solid ${ACCENT}30` }}>
                <h3 className="font-display text-xl font-semibold mb-2">Need more help?</h3>
                <p className="text-[var(--foreground-muted)] mb-4">
                  Contact us at{" "}
                  <a href="mailto:support@rapto.app" style={{ color: ACCENT }}>support@rapto.app</a>
                </p>
              </div>
            </Section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--card-border)] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image src="/app-icon.png" alt="" width={24} height={24} />
            <span className="text-sm text-[var(--foreground-muted)]">
              © {new Date().getFullYear()} Rapto · GPL-3.0
            </span>
          </div>
          <div className="flex items-center gap-6 max-[360px]:gap-3">
            <Link href="/" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)]">
              Home
            </Link>
            <Link href="/changelog" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)]">
              Changelog
            </Link>
            <Link href="/privacy" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)]">
              Privacy
            </Link>
            <a href="https://github.com/LevkaDev/Rapto" target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)]">
              GitHub
            </a>
            <a href="mailto:support@rapto.app" className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)]">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
