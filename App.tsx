import React, { useState } from "react";
import Card from "./components/Card";
import {
  BookmarkRibbon,
  PaperClip,
  BinderClip,
  CircleSticker,
  WashiTape,
  StarIcon,
} from "./components/Decorations";
import {
  PROJECTS,
  TECH_STACK,
  SOCIALS,
  EXPERIENCE,
  DEVELOPER_NAME,
  DEVELOPER_ROLE,
  CURRENT_YEAR,
} from "./constants";
import { Project, SocialLink } from "./types";

// Helper for Social Icons
const getSocialIcon = (platform: string) => {
  const className = "w-5 h-5";
  switch (platform.toLowerCase()) {
    case "github":
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case "twitter":
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
        </svg>
      );
    default:
      return <div className="w-5 h-5 bg-ink rounded-full"></div>;
  }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"projects" | "about">("projects");

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 font-sans text-ink selection:bg-accent-green selection:text-white">
      {/* Main Board Container */}
      <div className="max-w-7xl mx-auto bg-sage-bg border-[3px] border-ink rounded-3xl shadow-comic relative overflow-hidden pb-12 transition-all duration-500">
        {/* Decorative Top Bar */}
        <div className="h-4 bg-accent-green border-b-2 border-ink w-full absolute top-0 left-0 z-10 opacity-50"></div>

        {/* Hanging Bookmark */}
        <BookmarkRibbon
          className="left-5 -top-2 w-12 h-24 scale-125 z-20"
          color="#99d98c"
        />

        {/* --- Header Section --- */}
        <header className="relative pt-20 px-8 md:px-16 pb-8 flex flex-col items-start gap-6 z-20">
          <div className="relative z-10 group">
            {/* Floating Badge */}
            <div className="inline-block bg-paper px-6 py-2 rounded-t-xl border-2 border-b-0 border-ink transform -rotate-2 translate-y-2 shadow-sm group-hover:rotate-0 transition-transform">
              <span className="font-hand font-bold text-xl text-gray-500">
                My Portfolio
              </span>
            </div>

            {/* Main Title Card */}
            <div className="bg-paper border-2 border-ink rounded-xl rounded-tl-none p-6 shadow-comic relative">
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-2 font-hand relative inline-block">
                {DEVELOPER_NAME}
                {/* Decorative underline */}
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-soft-yellow opacity-60 -skew-x-12 rounded-full"></div>
              </h1>
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="bg-mint px-3 py-1 rounded border border-ink text-sm font-bold uppercase hover:bg-accent-green transition-colors cursor-default">
                  {DEVELOPER_ROLE}
                </span>
                <span className="bg-paper px-3 py-1 rounded border border-ink text-sm font-bold uppercase animate-pulse">
                  {CURRENT_YEAR}
                </span>
              </div>

              {/* Sticker decoration */}
              <div className="absolute -top-6 -right-6 hidden md:block animate-float">
                <svg
                  width="60"
                  height="60"
                  viewBox="0 0 100 100"
                  className="fill-soft-teal stroke-ink stroke-2"
                >
                  <path d="M50 0 L63 32 L98 35 L71 59 L79 93 L50 75 L21 93 L29 59 L2 35 L37 32 Z" />
                </svg>
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold font-hand text-xs">
                  HIRE!
                </span>
              </div>
            </div>
          </div>

          {/* Tag - Positioned absolutely on desktop to sit high up, relative on mobile */}
          <div className="absolute self-auto top-10 right-5 z-20">
            <div className="border-2 border-ink rounded-full px-6 py-2 bg-paper shadow-comic rotate-2 hover:rotate-3 transition-transform cursor-default">
              <span className="font-hand font-bold text-2xl text-ink">
                Design Engineer
              </span>
            </div>
          </div>
        </header>

        {/* --- Main Content Grid --- */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 md:px-12 relative z-10">
          {/* LEFT COLUMN (Navigation / Intro) */}
          <aside className="lg:col-span-3 space-y-8 flex flex-col">
            {/* Navigation Card */}
            <Card
              title="Navigation"
              className="bg-paper min-h-[200px] hover:shadow-comic-hover transition-shadow"
            >
              <nav className="flex flex-col gap-3">
                <button
                  onClick={() => setActiveTab("projects")}
                  className={`group text-left px-4 py-3 rounded-lg border-2 border-ink font-bold transition-all relative overflow-hidden ${
                    activeTab === "projects"
                      ? "bg-soft-teal shadow-comic translate-x-2"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <span className="relative z-10">Projects & Works</span>
                  {activeTab === "projects" && (
                    <div className="absolute inset-0 bg-white opacity-20 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("about")}
                  className={`group text-left px-4 py-3 rounded-lg border-2 border-ink font-bold transition-all relative overflow-hidden ${
                    activeTab === "about"
                      ? "bg-soft-yellow shadow-comic translate-x-2"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <span className="relative z-10">About Developer</span>
                  {activeTab === "about" && (
                    <div className="absolute inset-0 bg-white opacity-20 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  )}
                </button>
              </nav>
            </Card>

            {/* Resume & Contact Card */}
            <div className="bg-soft-yellow border-2 border-ink rounded-xl p-0 shadow-comic relative overflow-hidden group">
              <div className="px-4 py-2 bg-white/50 border-b-2 border-ink font-bold text-sm uppercase flex justify-between items-center">
                <span>Get in Touch</span>
                <div className="w-2 h-2 rounded-full bg-ink"></div>
              </div>
              <div className="p-5 flex flex-col gap-3">
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 bg-paper border-2 border-ink rounded-lg py-2 font-bold hover:bg-white hover:translate-x-1 transition-all shadow-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    ></path>
                  </svg>
                  <span>Download CV</span>
                </a>
                <a
                  href="mailto:hello@example.com"
                  className="flex items-center justify-center gap-2 bg-ink text-white border-2 border-transparent rounded-lg py-2 font-bold hover:bg-accent-green hover:text-ink hover:border-ink transition-all shadow-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                  <span>Send Message</span>
                </a>
              </div>
              {/* Corner tape */}
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-mint border-2 border-ink transform rotate-45"></div>
            </div>

            {/* Profile / Photo Placeholder */}
            <div className="border-2 border-ink bg-mint p-4 rounded-xl shadow-comic relative hover-tilt transition-transform duration-300">
              {/* Tape Decoration */}
              <WashiTape
                className="-top-3 left-1/2 -translate-x-1/2 z-20"
                color="#ffcccb"
              />

              <div className="aspect-square bg-paper border-2 border-ink rounded-lg overflow-hidden relative group">
                <img
                  src="https://picsum.photos/400/400"
                  alt="Developer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-0 left-0 w-full bg-ink text-white text-center py-1 text-xs font-bold uppercase transform translate-y-full group-hover:translate-y-0 transition-transform">
                  Available for work
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="font-hand text-xl font-bold">Lee Hyein (Ref)</p>
                <p className="text-sm opacity-70">Based in Creative City</p>
              </div>
              <div className="absolute -bottom-3 -right-3">
                <CircleSticker className="w-12 h-12 rotate-12 hover:rotate-180 transition-transform duration-700" />
              </div>
            </div>
          </aside>

          {/* CENTER COLUMN (Main Display) */}
          <section className="lg:col-span-6 flex flex-col gap-8 min-h-[600px]">
            {/* Top Display Area */}
            <div className="bg-soft-teal border-2 border-ink rounded-2xl p-8 shadow-comic relative flex flex-col justify-center items-center text-center overflow-hidden">
              {/* Background pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(#2c3e2e 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              ></div>

              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-black/10 rounded-full"></div>
              <h2
                key={activeTab}
                className="text-3xl font-black uppercase tracking-widest text-paper drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] mb-3 animate-enter relative z-10"
              >
                {activeTab === "projects" ? "Featured Works" : "Developer Bio"}
              </h2>
              <p className="font-hand text-xl max-w-md relative z-10">
                {activeTab === "projects"
                  ? "Building digital products with a focus on usability and aesthetic delight."
                  : "Passionate about bridging the gap between design and engineering through clean code."}
              </p>
            </div>

            {/* Content Switcher */}
            <div className="relative">
              {activeTab === "projects" ? (
                <div className="space-y-8 animate-enter">
                  {PROJECTS.map((project, idx) => (
                    <div key={project.id} className="group relative">
                      {/* Project Card */}
                      <div
                        className={`relative z-10 border-2 border-ink rounded-xl p-0 overflow-hidden bg-paper transition-all duration-300 hover:-translate-y-2 hover:shadow-comic-hover shadow-comic`}
                      >
                        {/* Header */}
                        <div
                          className={`px-5 py-3 border-b-2 border-ink flex justify-between items-center ${
                            project.color === "mint"
                              ? "bg-mint"
                              : project.color === "teal"
                              ? "bg-soft-teal"
                              : "bg-soft-yellow"
                          }`}
                        >
                          <h3 className="font-bold text-lg flex items-center gap-2">
                            {project.title}
                            {project.link && (
                              <span className="text-xs bg-white/50 px-2 py-0.5 rounded-full border border-ink/20">
                                LIVE
                              </span>
                            )}
                          </h3>
                          <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full border border-ink bg-white"></div>
                            <div className="w-2 h-2 rounded-full border border-ink bg-white"></div>
                          </div>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                          <p className="mb-6 text-sm leading-relaxed font-medium text-ink/80">
                            {project.description}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-white border border-ink rounded text-xs font-bold shadow-[2px_2px_0_0_rgba(44,62,46,0.2)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-3 pt-4 border-t-2 border-dashed border-ink/20">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center bg-ink text-white py-2 rounded-lg font-bold text-sm hover:bg-accent-green hover:text-ink hover:border-ink border-2 border-transparent transition-all"
                              >
                                View App
                              </a>
                            )}
                            {project.repo && (
                              <a
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center bg-paper border-2 border-ink py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors"
                              >
                                Source Code
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6 animate-enter">
                  {/* Experience / Bio Layout */}
                  <div className="bg-paper border-2 border-ink rounded-xl p-8 shadow-comic relative">
                    <PaperClip className="absolute -right-4 top-10 rotate-12 z-20" />

                    <div className="absolute -top-3 left-6 bg-soft-pink border-2 border-ink px-3 py-1 rounded text-xs font-bold rotate-2 shadow-sm">
                      CAREER PATH
                    </div>
                    <div className="space-y-8 mt-4">
                      {EXPERIENCE.map((exp) => (
                        <div
                          key={exp.id}
                          className="relative pl-6 border-l-2 border-ink/20 last:border-0"
                        >
                          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-ink bg-soft-yellow"></div>

                          <div>
                            <h4 className="font-bold text-xl">{exp.role}</h4>
                            <p className="text-sm font-bold opacity-60 mb-2 font-mono">
                              {exp.company} • {exp.period}
                            </p>
                            <p className="text-sm leading-relaxed">
                              {exp.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Updated: Education / Certifications Section */}
                  <div className="bg-paper border-2 border-ink rounded-xl p-0 shadow-comic relative transform -rotate-1 hover:rotate-0 transition-transform overflow-hidden">
                    <div className="bg-soft-teal/20 p-4 border-b-2 border-ink flex items-center justify-between">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        <span className="text-xl">🎓</span> Certifications
                      </h3>
                      <span className="text-xs font-mono opacity-60">
                        VERIFIED
                      </span>
                    </div>
                    <div className="p-6 relative">
                      {/* Notebook lines */}
                      <div
                        className="absolute inset-0 pointer-events-none opacity-10"
                        style={{
                          background:
                            "linear-gradient(transparent 95%, #99d98c 95%)",
                          backgroundSize: "100% 24px",
                        }}
                      ></div>

                      <ul className="space-y-4 text-sm relative z-10">
                        <li className="flex items-start gap-3 group">
                          <div className="w-5 h-5 rounded border-2 border-ink bg-soft-yellow flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:bg-accent-green transition-colors">
                            A
                          </div>
                          <div>
                            <strong className="block text-base">
                              Three.js Journey
                            </strong>
                            <span className="opacity-70">
                              Bruno Simon • 2025
                            </span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3 group">
                          <div className="w-5 h-5 rounded border-2 border-ink bg-soft-pink flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:bg-accent-green transition-colors">
                            B
                          </div>
                          <div>
                            <strong className="block text-base">
                              Google Gemini API Course
                            </strong>
                            <span className="opacity-70">
                              Google Cloud • 2026
                            </span>
                          </div>
                        </li>
                        <li className="flex items-start gap-3 group">
                          <div className="w-5 h-5 rounded border-2 border-ink bg-soft-teal flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 group-hover:bg-accent-green transition-colors">
                            C
                          </div>
                          <div>
                            <strong className="block text-base">
                              Claude Code Masterclass
                            </strong>
                            <span className="opacity-70">
                              Anthropic Academy • 2026
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* New: Personal Interests / Reading */}
                  <div className="bg-paper border-2 border-ink rounded-xl p-6 shadow-comic flex gap-6 items-center">
                    <div className="w-24 shrink-0 rotate-[-4deg] shadow-md border border-ink/20">
                      {/* Book Cover Placeholder */}
                      <img
                        src="https://m.media-amazon.com/images/I/817HaeblezL._AC_UF1000,1000_QL80_.jpg"
                        alt="Atomic Habits"
                        className="w-full rounded-sm"
                      />
                    </div>
                    <div>
                      <div className="bg-soft-pink inline-block px-2 py-0.5 rounded border border-ink text-xs font-bold mb-2">
                        CURRENTLY READING
                      </div>
                      <h3 className="font-bold text-lg leading-tight">
                        Atomic Habits
                      </h3>
                      <p className="text-sm opacity-70 mb-2">James Clear</p>
                      <p className="text-sm italic">
                        "Small habits make a big difference."
                      </p>
                    </div>
                  </div>

                  {/* Daily Quote */}
                  <div className="bg-soft-yellow border-2 border-ink rounded-xl p-6 shadow-comic transform rotate-1 hover:rotate-0 transition-transform">
                    <h3 className="font-hand text-2xl font-bold mb-2 flex items-center gap-2">
                      <span>✨</span> Daily Motivation
                    </h3>
                    <p className="font-hand text-xl italic leading-relaxed">
                      "Make it work, make it right, make it fast. In that
                      order."
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* RIGHT COLUMN (Tech Stack / Metadata) */}
          <aside className="lg:col-span-3 space-y-8 flex flex-col relative">
            {/* "Software Used" Clipboard Style */}
            <div className="relative group">
              {/* The Clip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 transition-transform group-hover:-translate-y-1">
                <BinderClip />
              </div>

              {/* The Paper Board */}
              <div
                className="bg-paper border-2 border-ink rounded-lg p-6 pt-12 shadow-comic relative z-10 min-h-[400px]"
                style={{
                  backgroundImage:
                    "linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                  backgroundColor: "#fff",
                }}
              >
                {/* Clipboard Header */}
                <div className="flex justify-between items-center border-b-2 border-ink pb-2 mb-6 mt-7">
                  <h3 className="font-bold text-lg uppercase tracking-wider">
                    Tech Stack
                  </h3>
                </div>

                {/* Sticker Grid */}
                <div className="flex flex-wrap justify-center gap-3 content-start">
                  {TECH_STACK.map((tech, i) => {
                    const isAI = tech.toLowerCase().includes("ai");
                    // Randomize rotation slightly for sticker effect
                    const rotation =
                      i % 3 === 0 ? "2deg" : i % 3 === 1 ? "-2deg" : "1deg";

                    return (
                      <div
                        key={tech}
                        style={{ transform: `rotate(${rotation})` }}
                        className={`
                            px-3 py-2 border-2 border-ink rounded-md text-xs font-bold shadow-[2px_2px_0_rgba(0,0,0,0.15)] 
                            hover:scale-110 hover:shadow-[4px_4px_0_rgba(0,0,0,0.2)] hover:z-20 transition-all cursor-default select-none relative
                            ${
                              isAI
                                ? "bg-gradient-to-br from-yellow-200 to-yellow-400 ring-2 ring-orange-400 ring-offset-1 z-10"
                                : i % 4 === 0
                                ? "bg-mint"
                                : i % 4 === 1
                                ? "bg-soft-pink"
                                : i % 4 === 2
                                ? "bg-soft-teal"
                                : "bg-white"
                            }
                          `}
                      >
                        {/* Screw head decoration for "plate" look on some, or just sticker look */}
                        {isAI && (
                          <StarIcon className="inline-block w-3 h-3 mr-1 -mt-0.5 text-orange-600 animate-pulse" />
                        )}
                        {tech}
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Sketch */}
                <div className="mt-8 border-t-2 border-ink border-dashed pt-7 opacity-80 group-hover:opacity-100 transition-opacity flex flex-col items-center">
                  <div className="relative">
                    <div className="bg-soft-teal w-14 h-14 rounded-full border-2 border-ink flex items-center justify-center mb-2 animate-bounce shadow-sm">
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                        ></path>
                      </svg>
                    </div>
                    <div className="absolute -right-2 -bottom-1 bg-soft-yellow px-1 border border-ink rounded text-[10px] font-bold rotate-12">
                      PRO
                    </div>
                  </div>
                  <p className="text-center font-hand text-lg font-bold">
                    Design + Code
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links Folder */}
            <div className="relative pt-4">
              {/* Folder Tab */}
              <div className="absolute top-0 left-0 bg-soft-pink border-2 border-ink border-b-0 rounded-t-lg px-4 py-2 font-bold text-xs z-0 translate-y-2 translate-x-4">
                CONTACT
              </div>
              <div className="bg-mint border-2 border-ink rounded-xl p-6 shadow-comic relative z-10">
                <ul className="space-y-3">
                  {SOCIALS.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-paper border-2 border-ink rounded px-3 py-2 text-sm font-bold hover:bg-white hover:translate-x-1 hover:-translate-y-0.5 hover:shadow-sm transition-all flex justify-between items-center group"
                      >
                        <div className="flex items-center gap-2">
                          {getSocialIcon(social.platform)}
                          <span>{social.platform}</span>
                        </div>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Decorative lines at bottom */}
                <div className="flex justify-end gap-1 mt-4">
                  <div className="w-1 h-6 bg-ink opacity-20 rounded-full"></div>
                  <div className="w-1 h-6 bg-ink opacity-20 rounded-full"></div>
                  <div className="w-1 h-6 bg-ink opacity-20 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Random Decoration */}
            <div className="absolute -bottom-6 -right-4 w-24 h-24 pointer-events-none opacity-50">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-spin [animation-duration:10s]"
              >
                <path
                  d="M50 0 L61 35 L98 35 L68 57 L79 91 L50 70 L21 91 L32 57 L2 35 L39 35 Z"
                  fill="#fff475"
                  stroke="#2c3e2e"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </aside>
        </main>

        {/* --- Footer Area --- */}
        <footer className="mt-16 px-12 pb-4 flex justify-between items-end opacity-60">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded border-2 border-ink bg-white hover:bg-soft-pink transition-colors"></div>
            <div className="w-8 h-8 rounded border-2 border-ink bg-white hover:bg-soft-yellow transition-colors"></div>
            <div className="w-8 h-8 rounded border-2 border-ink bg-white hover:bg-soft-teal transition-colors"></div>
          </div>
          <p className="font-hand font-bold text-sm">
            {" "}
            Designed for Fun © {CURRENT_YEAR}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
