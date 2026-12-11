export type CompetitorSlug = "aerospace" | "yabai" | "rectangle";

export const COMPETITOR_SLUGS: CompetitorSlug[] = [
  "aerospace",
  "yabai",
  "rectangle",
];

export type CellTone = "yes" | "partial" | "no" | "info";

export interface ComparisonCell {
  label: string;
  detail?: string;
  tone: CellTone;
}

export interface OverviewRow {
  feature: string;
  hint?: string;
  rapto: ComparisonCell;
  aerospace: ComparisonCell;
  yabai: ComparisonCell;
  rectangle: ComparisonCell;
}

export interface HeadToHeadRow {
  feature: string;
  hint?: string;
  rapto: ComparisonCell;
  competitor: ComparisonCell;
}

export interface SwitchStep {
  title: string;
  description: string;
}

export interface CompetitorComparison {
  slug: CompetitorSlug;
  name: string;
  badge: string;
  shortSummary: string;
  seo: {
    title: string;
    description: string;
  };
  heroSubtitle: string;
  coreDifferenceTitle: string;
  coreDifferenceBody: string;
  rows: HeadToHeadRow[];
  chooseRapto: string[];
  chooseCompetitor: string[];
  switchHeading: string;
  switchSteps: SwitchStep[];
}

export const OVERVIEW_ROWS: OverviewRow[] = [
  {
    feature: "Price & license",
    rapto: { label: "Free & open source", detail: "GPL-3.0, no Pro tier", tone: "yes" },
    aerospace: { label: "Free & open source", detail: "MIT", tone: "yes" },
    yabai: { label: "Free & open source", detail: "MIT", tone: "yes" },
    rectangle: { label: "Free / $9.99 Pro", detail: "Free is MIT; Pro is paid", tone: "partial" },
  },
  {
    feature: "System Integrity Protection (SIP)",
    hint: "macOS built-in security layer",
    rapto: { label: "Stays enabled", detail: "All features work with SIP on", tone: "yes" },
    aerospace: { label: "Stays enabled", detail: "Never requires disabling SIP", tone: "yes" },
    yabai: { label: "Partially off for Spaces", detail: "Needed for Space switching & moving", tone: "partial" },
    rectangle: { label: "Stays enabled", detail: "Uses standard Accessibility API", tone: "yes" },
  },
  {
    feature: "Native macOS Spaces",
    hint: "Mission Control & real desktops",
    rapto: { label: "Native Spaces", detail: "Full Space control & per-Space modes", tone: "yes" },
    aerospace: { label: "Emulated workspaces", detail: "Parks hidden windows in a corner", tone: "partial" },
    yabai: { label: "Native Spaces", detail: "Full control requires SIP off", tone: "partial" },
    rectangle: { label: "Basic coexistence", detail: "No Space switching or Space modes", tone: "partial" },
  },
  {
    feature: "Tiling & snapping modes",
    rapto: { label: "4 modes per Space", detail: "Drag to Snap, Manual, Auto Tiling, None", tone: "yes" },
    aerospace: { label: "Tree & accordion", detail: "i3-style splits + float toggle", tone: "yes" },
    yabai: { label: "BSP, stack, float", detail: "Selectable per Space via CLI", tone: "yes" },
    rectangle: { label: "Manual snapping", detail: "Edge drag & shortcuts; no Auto Tiling", tone: "partial" },
  },
  {
    feature: "Visual custom layout editor",
    rapto: { label: "Built in", detail: "Draw zones or save open windows", tone: "yes" },
    aerospace: { label: "No", detail: "Splits only", tone: "no" },
    yabai: { label: "No", detail: "BSP ratios via scripts", tone: "no" },
    rectangle: { label: "Pro only ($9.99)", detail: "Custom snap areas & app layouts", tone: "partial" },
  },
  {
    feature: "Window groups in a slot",
    rapto: { label: "Built in", detail: "Draggable horizontal/vertical pill", tone: "yes" },
    aerospace: { label: "Accordion layout", detail: "Stacked container inside tree", tone: "partial" },
    yabai: { label: "Stack layout", detail: "Via CLI / shortcuts", tone: "partial" },
    rectangle: { label: "No", detail: "Windows overlap individually", tone: "no" },
  },
  {
    feature: "Desktops Bar (Space switcher)",
    rapto: { label: "Built in", detail: "Instant jump & drag apps across Spaces", tone: "yes" },
    aerospace: { label: "No", detail: "Pair with SketchyBar", tone: "no" },
    yabai: { label: "No", detail: "Pair with SketchyBar", tone: "no" },
    rectangle: { label: "No", detail: "No Space switcher bar", tone: "no" },
  },
  {
    feature: "Live 3D window switcher",
    hint: "Window Flow preview switcher",
    rapto: { label: "Built in", detail: "Optional Screen Recording, stays local", tone: "yes" },
    aerospace: { label: "No", tone: "no" },
    yabai: { label: "No", tone: "no" },
    rectangle: { label: "No", tone: "no" },
  },
  {
    feature: "One-click multi-app Workspaces",
    rapto: { label: "Built in", detail: "Launch, arrange & close app sets", tone: "yes" },
    aerospace: { label: "Manual scripts", detail: "Via shell hooks in TOML", tone: "partial" },
    yabai: { label: "Manual scripts", detail: "Via shell scripts", tone: "partial" },
    rectangle: { label: "Pro only ($9.99)", detail: "App Layouts in Rectangle Pro", tone: "partial" },
  },
  {
    feature: "Configuration & setup",
    rapto: { label: "Native GUI + JSON", detail: "Searchable Settings, Vim preset, export/import", tone: "yes" },
    aerospace: { label: "TOML file only", detail: "~/.config/aerospace/aerospace.toml", tone: "info" },
    yabai: { label: "Shell script + skhd", detail: "yabairc + separate hotkey daemon", tone: "info" },
    rectangle: { label: "Native GUI", detail: "Preferences window + defaults", tone: "yes" },
  },
  {
    feature: "Built-in CLI & URL scheme",
    rapto: { label: "rapto CLI + rapto://", detail: "Included in app & Homebrew cask", tone: "yes" },
    aerospace: { label: "aerospace CLI", detail: "Rich CLI, no URL scheme", tone: "yes" },
    yabai: { label: "yabai -m CLI", detail: "Scriptable JSON queries, no URL scheme", tone: "yes" },
    rectangle: { label: "Pro URL scheme", detail: "No CLI; URL scheme in Pro only", tone: "partial" },
  },
  {
    feature: "Raycast & AppleScript",
    rapto: { label: "Both built in", detail: "Official Raycast extension + AppleScript", tone: "yes" },
    aerospace: { label: "Community scripts", detail: "Via CLI calls", tone: "partial" },
    yabai: { label: "Community scripts", detail: "Via CLI calls", tone: "partial" },
    rectangle: { label: "Community / Pro", detail: "Via shortcuts or Pro URLs", tone: "partial" },
  },
  {
    feature: "macOS compatibility",
    rapto: { label: "macOS 26 Tahoe+", detail: "Apple Silicon & Intel", tone: "info" },
    aerospace: { label: "macOS 13 Ventura+", detail: "Broad older OS support", tone: "info" },
    yabai: { label: "macOS 12+", detail: "Scripting addition tracks OS updates", tone: "info" },
    rectangle: { label: "macOS 10.15+", detail: "Supports older macOS versions", tone: "info" },
  },
];

export const COMPETITORS: Record<CompetitorSlug, CompetitorComparison> = {
  aerospace: {
    slug: "aerospace",
    name: "AeroSpace",
    badge: "i3-style config tiler",
    shortSummary:
      "Native macOS Spaces, visual layouts, and Desktops Bar vs. i3 tree splits, TOML config, and emulated workspaces.",
    seo: {
      title: "Rapto vs AeroSpace — macOS Tiling Window Manager Comparison",
      description:
        "Compare Rapto and AeroSpace for macOS: native Spaces vs. emulated workspaces, visual layouts + CLI vs. TOML-only config, Desktops Bar, and Window Flow.",
    },
    heroSubtitle:
      "Both keep SIP enabled and are free, open-source macOS tilers. The big split is how they treat macOS Spaces — and whether you want a visual macOS tool with a CLI, or a pure i3-style TOML workflow.",
    coreDifferenceTitle: "Real macOS Spaces vs. emulated workspaces",
    coreDifferenceBody:
      "AeroSpace sidesteps macOS Mission Control by emulating virtual workspaces inside a single native Space and tucking hidden windows into the corner of the screen. Rapto works directly with real macOS Spaces and Mission Control, keeps SIP enabled, and lets each Space or display choose its own mode — Auto Tiling, Manual custom layouts, Drag to Snap, or None — while still shipping a built-in rapto CLI and Vim preset.",
    rows: [
      {
        feature: "Spaces architecture",
        rapto: {
          label: "Real macOS Spaces",
          detail: "Works with Mission Control & native desktops, no corner-parked windows",
          tone: "yes",
        },
        competitor: {
          label: "Emulated workspaces",
          detail: "Fast switching, but hides inactive windows in a screen corner",
          tone: "partial",
        },
      },
      {
        feature: "System Integrity Protection",
        rapto: { label: "SIP stays on", tone: "yes" },
        competitor: { label: "SIP stays on", tone: "yes" },
      },
      {
        feature: "Tiling model",
        rapto: {
          label: "Auto Tiling + custom Manual layouts + Drag to Snap",
          detail: "Different mode per Space and per display, or None for free-floating",
          tone: "yes",
        },
        competitor: {
          label: "i3 tree splits & accordion",
          detail: "Nested horizontal/vertical splits across workspaces",
          tone: "yes",
        },
      },
      {
        feature: "Visual layout editor",
        rapto: {
          label: "Draw zones on screen",
          detail: "Or capture your current open windows as a reusable layout in one click",
          tone: "yes",
        },
        competitor: {
          label: "None",
          detail: "Tree layouts are built interactively with shortcuts",
          tone: "no",
        },
      },
      {
        feature: "Settings & configuration",
        rapto: {
          label: "Native SwiftUI Settings + JSON",
          detail: "Searchable Settings (⌘F), Smart App Scanner, CLI export/import",
          tone: "yes",
        },
        competitor: {
          label: "Declarative TOML file",
          detail: "~/.config/aerospace/aerospace.toml — ideal for Git dotfiles",
          tone: "info",
        },
      },
      {
        feature: "Desktops Bar & Space switching",
        rapto: {
          label: "Built-in Desktops Bar",
          detail: "App icons per Space, instant jump, drag icons to move windows",
          tone: "yes",
        },
        competitor: {
          label: "Requires external bar",
          detail: "Menu bar indicator only; pair with SketchyBar for a full bar",
          tone: "partial",
        },
      },
      {
        feature: "Window groups",
        rapto: {
          label: "Visual slot group badge",
          detail: "Horizontal or vertical pill, 3 sizes, drag icons to reorder or pull out",
          tone: "yes",
        },
        competitor: {
          label: "Accordion container",
          detail: "Keyboard-switched stacked windows inside a tree node",
          tone: "partial",
        },
      },
      {
        feature: "Live 3D window switcher",
        rapto: {
          label: "Window Flow 3D",
          detail: "Live previews across desktops (Screen Recording optional, stays local)",
          tone: "yes",
        },
        competitor: { label: "None", tone: "no" },
      },
      {
        feature: "CLI & automation",
        rapto: {
          label: "rapto CLI, rapto://, Raycast, AppleScript",
          detail: "Move/swap slots, move apps across Spaces, focus, float, pause",
          tone: "yes",
        },
        competitor: {
          label: "aerospace CLI + TOML callbacks",
          detail: "Includes on-window-detected rules for per-app routing",
          tone: "yes",
        },
      },
      {
        feature: "Vim-style keyboard navigation",
        rapto: { label: "One-click Vim preset", detail: "Built into Settings", tone: "yes" },
        competitor: { label: "Default config style", detail: "i3/Vim bindings in TOML", tone: "yes" },
      },
      {
        feature: "Multi-app Workspaces",
        rapto: {
          label: "Built in",
          detail: "Launch, lay out, and close app groups in one click",
          tone: "yes",
        },
        competitor: {
          label: "Shell scripts",
          detail: "Scriptable via startup or workspace callbacks",
          tone: "partial",
        },
      },
      {
        feature: "macOS version support",
        rapto: { label: "macOS 26 Tahoe+", tone: "info" },
        competitor: { label: "macOS 13 Ventura+", tone: "info" },
      },
    ],
    chooseRapto: [
      "You want real macOS Spaces and Mission Control to keep working naturally without windows parked in a corner.",
      "You like mixing Auto Tiling on one desktop, custom visual layouts on an ultrawide, and free-floating None on another.",
      "You want Desktops Bar, Window Flow 3D, window groups, and Workspaces working out of the box without configuring SketchyBar.",
      "You still want terminal control (rapto CLI, rapto:// links, Raycast) and Vim navigation without writing TOML first.",
    ],
    chooseCompetitor: [
      "You come from Linux i3wm and specifically want nested tree containers and accordion splits.",
      "You prefer a declarative aerospace.toml file checked into Git with on-window-detected routing rules and zero GUI.",
      "You want emulated workspaces that bypass macOS Space limits and animations on older macOS versions (13–15).",
    ],
    switchHeading: "Coming from AeroSpace? Set up Rapto in 1 minute",
    switchSteps: [
      {
        title: "Install with Homebrew",
        description:
          "The cask installs both Rapto.app and the rapto command-line tool automatically.",
      },
      {
        title: "Switch on the Vim shortcut preset",
        description:
          "Open Settings → Shortcuts and select the built-in Vim preset so directional focus and slot moves feel immediately familiar.",
      },
      {
        title: "Keep your terminal & script workflows",
        description:
          "Use rapto status, rapto move slot, rapto swap slot, and rapto move-to-space --app from scripts, Raycast, or rapto:// links.",
      },
    ],
  },

  yabai: {
    slug: "yabai",
    name: "yabai",
    badge: "BSP scriptable tiler",
    shortSummary:
      "Fast native Space switching and tiling with SIP fully on vs. deep BSP shell scripting that requires disabling SIP.",
    seo: {
      title: "Rapto vs yabai — macOS Tiling Window Manager Comparison",
      description:
        "Compare Rapto and yabai on macOS: full Space control with SIP enabled vs. SIP disabled + scripting addition, built-in hotkeys & Desktops Bar vs. skhd + SketchyBar.",
    },
    heroSubtitle:
      "Both work with native macOS Spaces and offer scriptable CLIs. Rapto gives you fast Space switching, tiling, hotkeys, and a Desktops Bar in one signed app with SIP enabled — while yabai trades SIP and setup time for deep BSP scripting.",
    coreDifferenceTitle: "Full Space control with SIP on vs. disabling SIP",
    coreDifferenceBody:
      "yabai's core BSP tiling works with SIP enabled, but switching Spaces, moving windows across Spaces, and removing macOS Space animations require partially disabling System Integrity Protection and injecting yabai's scripting addition into Dock.app. Rapto keeps SIP 100% enabled — safe for corporate and MDM-managed Macs — while still delivering instant Space switching, drag-to-Space moving, built-in hotkeys, and a local CLI.",
    rows: [
      {
        feature: "System Integrity Protection (SIP)",
        rapto: {
          label: "Stays fully enabled",
          detail: "Works on personal & MDM/corporate Macs, survives macOS updates cleanly",
          tone: "yes",
        },
        competitor: {
          label: "Partially disabled for Spaces",
          detail: "Requires csrutil flags + Dock scripting addition for Space control",
          tone: "partial",
        },
      },
      {
        feature: "Native macOS Spaces",
        rapto: {
          label: "Instant switching & drag-to-Space",
          detail: "Zero-slide Space jumps via Desktops Bar, shortcuts, or rapto CLI",
          tone: "yes",
        },
        competitor: {
          label: "Native Spaces via scripting addition",
          detail: "Create, destroy, focus & move across Spaces once SIP is lowered",
          tone: "partial",
        },
      },
      {
        feature: "Built-in keyboard shortcuts",
        rapto: {
          label: "Built in + Vim preset",
          detail: "No external hotkey daemon needed",
          tone: "yes",
        },
        competitor: {
          label: "Requires external daemon",
          detail: "Pair with skhd or another hotkey tool",
          tone: "no",
        },
      },
      {
        feature: "Tiling & layouts",
        rapto: {
          label: "Auto Tiling, Manual layouts, Drag to Snap, None",
          detail: "Independent mode per Space & per display",
          tone: "yes",
        },
        competitor: {
          label: "BSP, stack, and float",
          detail: "Dynamic binary space partitioning per Space",
          tone: "yes",
        },
      },
      {
        feature: "Visual custom layout editor",
        rapto: {
          label: "Built in",
          detail: "Draw custom zones or save open windows as a layout",
          tone: "yes",
        },
        competitor: {
          label: "None",
          detail: "Configured with ratios and shell commands",
          tone: "no",
        },
      },
      {
        feature: "Desktops Bar (status bar)",
        rapto: {
          label: "Built in",
          detail: "Liquid Glass & Neumorphic themes, app icons, drag-to-Space",
          tone: "yes",
        },
        competitor: {
          label: "Requires SketchyBar",
          detail: "No built-in bar UI",
          tone: "no",
        },
      },
      {
        feature: "Live 3D window switcher",
        rapto: {
          label: "Window Flow 3D",
          detail: "Optional Screen Recording, never saves or uploads",
          tone: "yes",
        },
        competitor: { label: "None", tone: "no" },
      },
      {
        feature: "CLI & scripting",
        rapto: {
          label: "rapto CLI + rapto:// + Raycast + AppleScript",
          detail: "JSON output, slot moves/swaps, app targeting, config export/import",
          tone: "yes",
        },
        competitor: {
          label: "yabai -m CLI + signals + rules",
          detail: "Extensive event signals, regex rules & jq-friendly queries",
          tone: "yes",
        },
      },
      {
        feature: "Setup & maintenance",
        rapto: {
          label: "Guided setup + auto-updates",
          detail: "Signed & notarized DMG or Homebrew cask, Smart App Scanner",
          tone: "yes",
        },
        competitor: {
          label: "Manual dotfiles stack",
          detail: "Maintain yabairc, skhdrc, sudoers entry & OS-update refreshes",
          tone: "partial",
        },
      },
      {
        feature: "One-click Workspaces",
        rapto: { label: "Built in", detail: "Launch, arrange & close app sets", tone: "yes" },
        competitor: { label: "Shell scripts", detail: "Write custom launch scripts", tone: "partial" },
      },
      {
        feature: "macOS version support",
        rapto: { label: "macOS 26 Tahoe+", tone: "info" },
        competitor: { label: "macOS 12+", tone: "info" },
      },
    ],
    chooseRapto: [
      "You want fast Space switching and tiling without disabling SIP (essential on work or MDM-managed Macs).",
      "You want one signed, self-updating app instead of maintaining yabai + skhd + SketchyBar after every macOS update.",
      "You want visual custom layouts, window groups, Desktops Bar, Window Flow 3D, and a built-in rapto CLI ready immediately.",
      "You want to leave specific Spaces in Drag to Snap or None without writing rules.",
    ],
    chooseCompetitor: [
      "You love building a fully custom Unix-style desktop around yabai + skhd + SketchyBar with shell signals and jq queries.",
      "You want classic binary space partitioning with fine-grained window rules, opacity, and padding tweaks via shell scripts.",
      "You're comfortable lowering SIP on a personal Mac, or you need support for macOS 12–15.",
    ],
    switchHeading: "Moving from yabai? Get up and running in 1 minute",
    switchSteps: [
      {
        title: "Install Rapto & the CLI together",
        description:
          "Run brew install --cask levkadev/tap/rapto — you get the signed app and the rapto binary on your PATH immediately.",
      },
      {
        title: "Turn on Auto Tiling + Vim shortcuts",
        description:
          "Pick Auto Tiling on your coding Spaces, enable the Vim preset in Settings, and keep your other Spaces in Manual or None.",
      },
      {
        title: "Swap yabai -m calls for rapto",
        description:
          "Use rapto --json status, rapto move slot, rapto swap slot, and rapto move-to-space --app in your scripts or Raycast flows — with SIP back on.",
      },
    ],
  },

  rectangle: {
    slug: "rectangle",
    name: "Rectangle",
    badge: "Classic edge snapper",
    shortSummary:
      "Free, open-source Auto Tiling, custom layouts, Desktops Bar, and Workspaces vs. classic edge snapping (with Pro features behind $9.99).",
    seo: {
      title: "Rapto vs Rectangle & Rectangle Pro — macOS Window Manager Comparison",
      description:
        "Compare Rapto with Rectangle and Rectangle Pro: Auto Tiling, custom layouts, window groups, Desktops Bar, Window Flow 3D, Workspaces, and CLI — free & open source.",
    },
    heroSubtitle:
      "Rectangle is a beloved, lightweight macOS window snapper. Rapto includes familiar drag-to-snap out of the box — then adds Auto Tiling, visual custom layouts, window groups, Desktops Bar, Workspaces, and a CLI for free, with no paid Pro upgrade.",
    coreDifferenceTitle: "Simple window snapping vs. a full workspace & tiling system",
    coreDifferenceBody:
      "Rectangle snaps one window at a time to halves, thirds, or quarters — and puts custom layouts, App Layouts, and URL triggers behind the $9.99 closed-source Rectangle Pro upgrade. Rapto gives you Drag to Snap when you want it, plus true Auto Tiling that reflows open windows automatically, custom visual layouts, stacked window groups, Desktops Bar, Window Flow 3D, and Workspaces — completely free and open source under GPL-3.0.",
    rows: [
      {
        feature: "Price & license",
        rapto: {
          label: "Free & open source (GPL-3.0)",
          detail: "Every feature included — no Pro tier, trial, or license key",
          tone: "yes",
        },
        competitor: {
          label: "Free (MIT) / Pro ($9.99)",
          detail: "Custom layouts, Workspaces & URL scheme require paid Pro",
          tone: "partial",
        },
      },
      {
        feature: "Drag-to-snap & keyboard snapping",
        rapto: {
          label: "Built in (Drag to Snap mode)",
          detail: "Edge & corner zones plus keyboard shortcuts",
          tone: "yes",
        },
        competitor: {
          label: "Built in",
          detail: "Fast edge drag & shortcuts for halves, thirds, quarters",
          tone: "yes",
        },
      },
      {
        feature: "Automatic window tiling",
        rapto: {
          label: "Built in (Auto Tiling mode)",
          detail: "Windows automatically arrange and reflow as apps open or close",
          tone: "yes",
        },
        competitor: {
          label: "Not included",
          detail: "Neither Rectangle nor Rectangle Pro auto-tiles windows",
          tone: "no",
        },
      },
      {
        feature: "Visual custom layout editor",
        rapto: {
          label: "Built in & free",
          detail: "Draw custom grids or save open windows as a layout in one click",
          tone: "yes",
        },
        competitor: {
          label: "Rectangle Pro only ($9.99)",
          detail: "Custom snap areas & sizes in paid upgrade",
          tone: "partial",
        },
      },
      {
        feature: "Per-Space & per-display modes",
        rapto: {
          label: "Independent per Space & display",
          detail: "Auto Tiling on MacBook, custom Manual layout on ultrawide, None for creative apps",
          tone: "yes",
        },
        competitor: {
          label: "Global snapping only",
          detail: "Pro adds display-change triggers, not per-Space tiling modes",
          tone: "partial",
        },
      },
      {
        feature: "Window groups in a slot",
        rapto: {
          label: "Built in",
          detail: "Stack multiple windows in one zone with a clean group badge",
          tone: "yes",
        },
        competitor: { label: "Not included", tone: "no" },
      },
      {
        feature: "Desktops Bar (Space switcher)",
        rapto: {
          label: "Built in",
          detail: "See every Space and open app; jump or drag windows across Spaces",
          tone: "yes",
        },
        competitor: { label: "Not included", tone: "no" },
      },
      {
        feature: "Live 3D window switcher",
        rapto: {
          label: "Window Flow 3D",
          detail: "Visual 3D window switcher (Screen Recording optional, stays local)",
          tone: "yes",
        },
        competitor: { label: "Not included", tone: "no" },
      },
      {
        feature: "Multi-app Workspaces",
        rapto: {
          label: "Built in & free",
          detail: "Launch, arrange, and close whole sets of apps in one click",
          tone: "yes",
        },
        competitor: {
          label: "Rectangle Pro only ($9.99)",
          detail: "App Layouts in paid Pro version",
          tone: "partial",
        },
      },
      {
        feature: "CLI, URL scheme & Raycast",
        rapto: {
          label: "rapto CLI, rapto://, Raycast, AppleScript",
          detail: "All built in and free",
          tone: "yes",
        },
        competitor: {
          label: "URL scheme in Pro only",
          detail: "No built-in CLI",
          tone: "partial",
        },
      },
      {
        feature: "macOS version support",
        rapto: { label: "macOS 26 Tahoe+", tone: "info" },
        competitor: { label: "macOS 10.15+ (Pro: 11+)", tone: "info" },
      },
    ],
    chooseRapto: [
      "You want more than half-and-quarter snapping — true Auto Tiling, custom visual layouts, window groups, and Workspaces.",
      "You use multiple macOS Spaces or an external monitor and want Desktops Bar, Window Flow 3D, and per-Space modes.",
      "You want all advanced features (custom layouts, Workspaces, URL links, CLI, Raycast) free and open source with no Pro paywall.",
      "You still want familiar Drag to Snap on Spaces where you prefer manual placement.",
    ],
    chooseCompetitor: [
      "You only need basic left/right/quarter snapping and never plan to use Spaces, Auto Tiling, or custom layouts.",
      "You're running an older version of macOS (macOS 10.15–15) where Rapto isn't supported yet.",
      "You already own Rectangle Pro and rely specifically on its Window Throw cursor gesture.",
    ],
    switchHeading: "Upgrading from Rectangle? Zero friction in 1 minute",
    switchSteps: [
      {
        title: "Download Rapto (DMG or Homebrew)",
        description:
          "Signed and notarized by Apple, completely free under GPL-3.0 — no account, trial, or Pro upgrade.",
      },
      {
        title: "Start in Drag to Snap",
        description:
          "Edge and corner snapping works just like you expect, so your muscle memory transfers on day one.",
      },
      {
        title: "Level up Space by Space",
        description:
          "Try Auto Tiling on your main work desktop, draw a custom Manual grid on an ultrawide, and pin Desktops Bar to hop between Spaces.",
      },
    ],
  },
};
