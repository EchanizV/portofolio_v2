import Image from "next/image";
import { profile } from "@/portfolio";

export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="avatar">
        <Image src={profile.avatar} alt="" width={650} height={650} preload unoptimized />
      </div>
      <div className="app-icon code">
        <svg
          viewBox="0 0 80 80"
          fill="none"
          stroke="white"
          strokeWidth="5.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M25 28 12 40l13 12m30-24 13 12-13 12M46 20 34 60" />
        </svg>
      </div>
      <div className="app-icon figma">
        <svg viewBox="0 0 80 80">
          <path d="M40 14h-9a9 9 0 1 0 0 18h9Z" fill="#ff5033" />
          <path d="M40 14h9a9 9 0 1 1 0 18h-9Z" fill="#ff8078" />
          <path d="M40 32h-9a9 9 0 1 0 0 18h9Z" fill="#a259ff" />
          <circle cx="49" cy="41" r="9" fill="#16b8ff" />
          <path d="M40 50h-9a9 9 0 1 0 9 9Z" fill="#00ce8d" />
        </svg>
      </div>
      <div className="app-icon layers">
        <svg viewBox="0 0 80 80">
          <path
            d="M12 52 38 38q2-1 4 0l26 14q2 2 0 4L42 70q-2 1-4 0L12 56q-2-2 0-4"
            fill="#ded5ff"
            fillOpacity=".72"
          />
          <path
            d="M12 38 38 24q2-1 4 0l26 14q2 2 0 4L42 56q-2 1-4 0L12 42q-2-2 0-4"
            fill="#f3efff"
            fillOpacity=".86"
          />
          <path d="M12 24 38 10q2-1 4 0l26 14q2 2 0 4L42 42q-2 1-4 0L12 28q-2-2 0-4" fill="white" />
        </svg>
      </div>
      <div className="app-icon terminal">
        <svg
          viewBox="0 0 80 80"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m18 23 16 15-16 15M41 55h19" />
        </svg>
      </div>
      <i className="orb orb-a" />
      <i className="orb orb-b" />
      <i className="glint glint-a" />
      <i className="glint glint-b" />
      <i className="glint glint-c" />
      <i className="glint glint-d" />
    </div>
  );
}

export function FolderIcon() {
  return (
    <svg viewBox="0 0 44 38" className="folder" aria-hidden="true">
      <defs>
        <linearGradient id="cover" x2="0" y2="1">
          <stop stopColor="#92e4ff" />
          <stop offset=".35" stopColor="#5cc2ff" />
          <stop offset="1" stopColor="#2793fa" />
        </linearGradient>
      </defs>
      <path d="M2 7q0-4 4-4h10q2 0 4 2l2 2h16q4 0 4 4v20q0 4-4 4H6q-4 0-4-4Z" fill="#178bf5" />
      <rect x="4" y="9" width="36" height="13" rx="3" fill="#e1faff" />
      <path
        d="M1 15q0-4 4-4h34q4 0 4 4l-1 17q0 3-4 3H6q-4 0-4-3Z"
        fill="url(#cover)"
        stroke="#fff"
        strokeWidth=".55"
      />
    </svg>
  );
}
