"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { InferenceConsole, type ConsoleLine } from "@/components/inference-console";
import { cn } from "@/lib/cn";

/**
 * "What I can build for you" — capabilities on one side, a live terminal on the
 * other, wired together: selecting a capability replays the console with that
 * discipline's illustrative project workflow.
 *
 * Implemented as a real tablist rather than a set of styled divs, so keyboard
 * users get arrow-key navigation and screen readers are told which panel each
 * tab controls. The console is the single tabpanel.
 *
 * Inline markup in the transcripts: {cyan:…} {green:…} {violet:…} {dim:…}
 */

type Accent = "cyan" | "violet" | "green";
type IconName = "vision" | "llm" | "stack";

type Capability = {
  id: string;
  label: string;
  title: string;
  body: string;
  items: string[];
  icon: IconName;
  accent: Accent;
  host: string;
  script: ConsoleLine[];
};

const ACCENTS: Record<Accent, { text: string; ring: string; dot: string; edge: string }> = {
  cyan: {
    text: "text-accent",
    ring: "border-accent/40 bg-accent/[0.08]",
    dot: "bg-accent",
    edge: "before:bg-accent",
  },
  violet: {
    text: "text-accent-violet",
    ring: "border-accent-violet/40 bg-accent-violet/[0.08]",
    dot: "bg-accent-violet",
    edge: "before:bg-accent-violet",
  },
  green: {
    text: "text-accent-green",
    ring: "border-accent-green/40 bg-accent-green/[0.08]",
    dot: "bg-accent-green",
    edge: "before:bg-accent-green",
  },
};

const CAPABILITIES: Capability[] = [
  {
    "id": "vision",
    "label": "Computer vision",
    "title": "Computer vision & AI integration",
    "body": "Camera-based tools, OpenCV preprocessing, and hosted AI integration: document digitization, gesture controls, and model experiments.",
    "items": [
      "Document capture & AI-assisted transcription",
      "MediaPipe hand tracking & gesture input",
      "CNN and YOLOv8 experiments"
    ],
    "icon": "vision",
    "accent": "cyan",
    "host": "smart-lamp",
    "script": [
      {
        "prompt": "$",
        "cmd": "python -m smart_lamp.cli dashboard",
        "out": [
          "{dim:Illustrative workflow — Smart Lamp}",
          "{cyan:capture} → {cyan:preprocess} → {violet:Gemini} → {green:export}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "preprocess(document_image)",
        "out": [
          "{cyan:OpenCV} · crop, orient, and prepare document input",
          "{dim:Check capture quality before AI processing}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "read_and_correct(document_image)",
        "out": [
          "{violet:Gemini Vision} · transcription and correction",
          "{dim:Review text and mathematics suggestions}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "export_document(format=\"pdf\")",
        "out": [
          "{green:PDF / Word export} · local document storage",
          "{dim:Access and share through the web dashboard}"
        ]
      }
    ]
  },
  {
    "id": "iot",
    "label": "IoT & embedded",
    "title": "Connected devices & embedded systems",
    "body": "ESP32 firmware, sensors, displays, and MQTT integrations connecting physical devices with desktop services, mobile apps, and dashboards.",
    "items": [
      "ESP32 / ESP8266 firmware & device setup",
      "MQTT over TLS & Home Assistant",
      "Flutter apps and Windows/Linux PC agents"
    ],
    "icon": "llm",
    "accent": "violet",
    "host": "pico",
    "script": [
      {
        "prompt": "$",
        "cmd": "pico.setup(device=\"desktop-01\")",
        "out": [
          "{dim:Illustrative workflow — Mini PC Assistant}",
          "{cyan:ESP32-S3} ↔ {violet:MQTT / TLS} ↔ {cyan:PC agent}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "telemetry.subscribe(\"desktop-01\")",
        "out": [
          "{cyan:CPU / GPU temperatures} · memory · network",
          "{dim:Update the TFT display and companion app}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "power.request(\"wake\")",
        "out": [
          "{violet:Wake-on-LAN} · requires PC configuration",
          "{dim:Desktop service handles graceful shutdown requests}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "integrations.list()",
        "out": [
          "{green:Flutter companion app}",
          "{green:Home Assistant dashboards}",
          "{dim:Windows .NET service · Linux Python agent}"
        ]
      }
    ]
  },
  {
    "id": "stack",
    "label": "Full-stack",
    "title": "Web applications & service platforms",
    "body": "Next.js interfaces, API-backed workflows, and database authorization, from Reverse Cloud’s bilingual portals to the EverShop customer and admin journeys.",
    "items": [
      "Next.js / React interfaces & REST APIs",
      "Supabase roles and database access policies",
      "Docker hosting through Cloudflare Tunnel"
    ],
    "icon": "stack",
    "accent": "green",
    "host": "reverse-cloud",
    "script": [
      {
        "prompt": "$",
        "cmd": "reverse_cloud.architecture()",
        "out": [
          "{dim:Illustrative workflow — Reverse Cloud}",
          "{cyan:Next.js} · {violet:FastAPI} · {green:Supabase}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "portal.routes()",
        "out": [
          "{cyan:Client} · projects, appointments, payments",
          "{cyan:Staff} · authorized operational workflows"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "access.check(user, database_roles)",
        "out": [
          "{violet:Supabase Auth} · server-side role checks",
          "{dim:Row-level security protects database access}"
        ]
      },
      {
        "prompt": ">>>",
        "cmd": "hosting.describe()",
        "out": [
          "{green:Docker services} behind Cloudflare Tunnel",
          "{dim:Health checks and rollback workflows}"
        ]
      }
    ]
  }
];

function Icon({ name, className }: { name: IconName; className?: string }) {
  const shared = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
  if (name === "vision") {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 3v5.8M21 12h-5.8M12 21v-5.8M3 12h5.8" />
      </svg>
    );
  }
  if (name === "llm") {
    return (
      <svg {...shared}>
        <circle cx="6" cy="7" r="2.2" />
        <circle cx="6" cy="17" r="2.2" />
        <circle cx="18" cy="12" r="2.2" />
        <path d="M8.1 8.2 15.9 11M8.1 15.8 15.9 13" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M12 3 21 7.5 12 12 3 7.5 12 3Z" />
      <path d="M3 12.2 12 16.7l9-4.5" />
      <path d="M3 16.7 12 21.2l9-4.5" />
    </svg>
  );
}

export function CapabilityShowcase() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const activeIndex = CAPABILITIES.findIndex((c) => c.id === activeId);
  const active = CAPABILITIES[activeIndex];

  /** Left/right arrows move between tabs, as expected of a tablist. */
  function onKeyDown(event: React.KeyboardEvent) {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const last = CAPABILITIES.length - 1;
    let next = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = activeIndex >= last ? 0 : activeIndex + 1;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = activeIndex <= 0 ? last : activeIndex - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    setActiveId(CAPABILITIES[next].id);
    document.getElementById(`cap-tab-${CAPABILITIES[next].id}`)?.focus();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.92fr,1.08fr] lg:items-start">
      {/* ── What I build ─────────────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Capabilities"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex flex-col gap-2.5"
      >
        {CAPABILITIES.map((capability, index) => {
          const selected = capability.id === activeId;
          const accent = ACCENTS[capability.accent];
          return (
            <button
              key={capability.id}
              id={`cap-tab-${capability.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="cap-console"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(capability.id)}
              className={cn(
                // A left edge bar marks the selection, so the active item is
                // not signalled by colour alone.
                "group relative w-full cursor-pointer overflow-hidden rounded-xl border p-4 text-left transition-colors duration-200",
                "before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:transition-opacity before:duration-200",
                accent.edge,
                selected
                  ? cn("border-line/20 bg-surface/[0.08] before:opacity-100")
                  : "border-line/10 bg-surface/[0.03] before:opacity-0 hover:border-line/20 hover:bg-surface/[0.06]"
              )}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
                    selected ? accent.ring : "border-line/10 bg-surface/[0.06]"
                  )}
                >
                  <Icon
                    name={capability.icon}
                    className={selected ? accent.text : "text-ink-300"}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] text-ink-300">
                      0{index + 1}
                    </span>
                    <h3
                      className={cn(
                        "font-display text-base transition-colors duration-200",
                        selected ? "text-ink-50" : "text-ink-100"
                      )}
                    >
                      {capability.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-ink-200">
                    {capability.body}
                  </p>

                  {/* Detail expands only for the selected capability, so the
                      column stays scannable instead of a wall of bullets. */}
                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.ul
                        key="items"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <span className="mt-3 block border-t border-line/10 pt-3">
                          {capability.items.map((item) => (
                            <span
                              key={item}
                              className="mb-1.5 flex gap-2.5 font-mono text-xs text-ink-100 last:mb-0"
                            >
                              <span
                                aria-hidden
                                className={cn(
                                  "mt-[6px] h-1 w-1 shrink-0 rounded-full",
                                  accent.dot
                                )}
                              />
                              <span>{item}</span>
                            </span>
                          ))}
                        </span>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </button>
          );
        })}

        <p className="mt-1 px-1 font-mono text-[11px] leading-relaxed text-ink-300">
          Pick one to see an illustrative workflow from that discipline.
        </p>
      </div>

      {/* ── Terminal ─────────────────────────────────────────────────── */}
      <div
        id="cap-console"
        role="tabpanel"
        aria-labelledby={`cap-tab-${active.id}`}
        className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]"
      >
        <InferenceConsole
          // Keying on the id remounts the console, which is the simplest way to
          // guarantee a clean replay when the selection changes.
          key={active.id}
          script={active.script}
          host={active.host}
        />
      </div>
    </div>
  );
}
