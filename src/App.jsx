import { useState, useEffect, useRef } from "react";

/* ─── SVG ICONS ─── */
const Icon = ({ d, size = 20, color = "currentColor", style: st, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0, ...st }}
    {...rest}
  >
    {d}
  </svg>
);

const Icons = {
  book: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
          <path d="M4 19.5A2.5 2.5 0 004 17V5a2 2 0 012-2h14v14H6.5" />
          <path d="M8 7h6" />
        </>
      }
    />
  ),
  bookOpen: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </>
      }
    />
  ),
  pen: (p) => (
    <Icon
      {...p}
      d={<path d="M17 3a2.83 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" />}
    />
  ),
  compass: (p) => (
    <Icon
      {...p}
      d={
        <>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </>
      }
    />
  ),
  fileText: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </>
      }
    />
  ),
  globe: (p) => (
    <Icon
      {...p}
      d={
        <>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </>
      }
    />
  ),
  calendar: (p) => (
    <Icon
      {...p}
      d={
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </>
      }
    />
  ),
  barChart: (p) => (
    <Icon
      {...p}
      d={
        <>
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </>
      }
    />
  ),
  target: (p) => (
    <Icon
      {...p}
      d={
        <>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </>
      }
    />
  ),
  clipBoard: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </>
      }
    />
  ),
  checkCircle: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </>
      }
    />
  ),
  clock: (p) => (
    <Icon
      {...p}
      d={
        <>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </>
      }
    />
  ),
  chevronDown: (p) => <Icon {...p} d={<polyline points="6 9 12 15 18 9" />} />,
  check: (p) => <Icon {...p} d={<polyline points="20 6 9 17 4 12" />} />,
  rocket: (p) => (
    <Icon
      {...p}
      d={
        <>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
          <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </>
      }
    />
  ),
};

const SUBJECT_ICONS = {
  math: Icons.compass,
  b1st: Icons.bookOpen,
  b2nd: Icons.pen,
  e1st: Icons.fileText,
  e2nd: Icons.globe,
};

/* ─── ANIMATED EXPAND WRAPPER ─── */
function AnimatedExpand({ open, children }) {
  const ref = useRef(null);
  const [h, setH] = useState(0);

  useEffect(() => {
    if (ref.current) setH(ref.current.scrollHeight);
  }, [open, children]);

  return (
    <div
      style={{
        overflow: "hidden",
        transition:
          "max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
        maxHeight: open ? h + 40 : 0,
        opacity: open ? 1 : 0,
      }}
    >
      <div ref={ref}>{children}</div>
    </div>
  );
}

/* ─── DARK THEME PALETTE ─── */
const DK = {
  bg: "#0F0F13",
  surface: "#1A1A23",
  card: "#1E1E2A",
  border: "#2A2A3A",
  borderLight: "#333346",
  text: "#E8E6F0",
  textSecondary: "#9896A8",
  textMuted: "#6E6C7E",
  accent: "#F59E0B",
  green: "#34D399",
  greenDark: "#059669",
  orange: "#F97316",
  purple: "#A78BFA",
};

const SUBJECTS_META = {
  math: {
    name: "Math",
    color: "#F97316",
    light: "rgba(249,115,22,0.1)",
    border: "rgba(249,115,22,0.25)",
  },
  b1st: {
    name: "Bangla 1st",
    color: "#A78BFA",
    light: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.25)",
  },
  b2nd: {
    name: "Bangla 2nd",
    color: "#22D3EE",
    light: "rgba(34,211,238,0.1)",
    border: "rgba(34,211,238,0.25)",
  },
  e1st: {
    name: "English 1st",
    color: "#F472B6",
    light: "rgba(244,114,182,0.1)",
    border: "rgba(244,114,182,0.25)",
  },
  e2nd: {
    name: "English 2nd",
    color: "#34D399",
    light: "rgba(52,211,153,0.1)",
    border: "rgba(52,211,153,0.25)",
  },
};

const SCHEDULE = [
  {
    day: 1,
    date: "Sun, 01 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09E8: \u09B8\u09C7\u099F \u0993 \u09AB\u09BE\u0982\u09B6\u09A8",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09A7\u09CD\u09AC\u09A8\u09BF \u0993 \u09AC\u09B0\u09CD\u09A3",
          "\u09B8\u09CD\u09AC\u09B0\u09A7\u09CD\u09AC\u09A8\u09BF",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09E7"] },
    ],
  },
  {
    day: 2,
    date: "Mon, 02 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09E8: Practice Problems",
        ],
      },
      { id: "e1st", topics: ["Passage-1"] },
      { id: "e2nd", topics: ["Gap Filling with Clues"] },
    ],
  },
  {
    day: 3,
    date: "Tue, 03 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09E9: \u09AC\u09C0\u099C\u0997\u09BE\u09A3\u09BF\u09A4\u09BF\u0995 \u09B0\u09BE\u09B6\u09BF (Part 1)",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09AC\u09CD\u09AF\u099E\u09CD\u099C\u09A8\u09A7\u09CD\u09AC\u09A8\u09BF",
          "\u09AC\u09B0\u09CD\u09A3\u09C7\u09B0 \u0989\u099A\u09CD\u099A\u09BE\u09B0\u09A3",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09E8"] },
    ],
  },
  {
    day: 4,
    date: "Wed, 04 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09E9: \u09AC\u09C0\u099C\u0997\u09BE\u09A3\u09BF\u09A4\u09BF\u0995 \u09B0\u09BE\u09B6\u09BF (Part 2)",
        ],
      },
      { id: "e1st", topics: ["Passage-2"] },
      { id: "e2nd", topics: ["Substitution Table"] },
    ],
  },
  {
    day: 5,
    date: "Thu, 05 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09E9: Practice Problems",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09B6\u09AC\u09CD\u09A6 \u0993 \u09AA\u09A6\u09C7\u09B0 \u0997\u09A0\u09A8",
          "\u0989\u09AA\u09B8\u09B0\u09CD\u0997 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09AC\u09CD\u09A6 \u0997\u09A0\u09A8",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09E9"] },
    ],
  },
  {
    day: 6,
    date: "Fri, 06 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EE: \u09AC\u09C3\u09A4\u09CD\u09A4 (Part 1)",
        ],
      },
      { id: "e1st", topics: ["Passage-4"] },
      { id: "e2nd", topics: ["Right form of Verbs"] },
    ],
  },
  {
    day: 7,
    date: "Sat, 07 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EE: \u09AC\u09C3\u09A4\u09CD\u09A4 (Part 2)",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09AF\u09BC \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09AC\u09CD\u09A6 \u0997\u09A0\u09A8",
          "\u09B8\u09AE\u09BE\u09B8 \u09AA\u09CD\u09B0\u0995\u09CD\u09B0\u09BF\u09AF\u09BC\u09BE\u09AF\u09BC \u09B6\u09AC\u09CD\u09A6 \u0997\u09A0\u09A8",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09EA"] },
    ],
  },
  {
    day: 8,
    date: "Sun, 08 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EE: Practice Problems",
        ],
      },
      { id: "e1st", topics: ["Passage-9"] },
      { id: "e2nd", topics: ["Changing Sentences"] },
    ],
  },
  {
    day: 9,
    date: "Mon, 09 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EF: \u09A4\u09CD\u09B0\u09BF\u0995\u09CB\u09A3\u09AE\u09BF\u09A4\u09BF\u0995 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (Part 1)",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09B6\u09AC\u09CD\u09A6\u09C7\u09B0 \u09B6\u09CD\u09B0\u09C7\u09A3\u09BF\u09AC\u09BF\u09AD\u09BE\u0997",
          "\u09AC\u09BF\u09B6\u09C7\u09B7\u09CD\u09AF",
          "\u09B8\u09B0\u09CD\u09AC\u09A8\u09BE\u09AE",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09EB"] },
    ],
  },
  {
    day: 10,
    date: "Tue, 10 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EF: \u09A4\u09CD\u09B0\u09BF\u0995\u09CB\u09A3\u09AE\u09BF\u09A4\u09BF\u0995 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (Part 2)",
        ],
      },
      { id: "e1st", topics: ["Passage-11"] },
      { id: "e2nd", topics: ["Tag Questions"] },
    ],
  },
  {
    day: 11,
    date: "Wed, 11 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E6\u09EF: Practice Problems",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09AC\u09BF\u09B6\u09C7\u09B7\u09A3",
          "\u0995\u09CD\u09B0\u09BF\u09AF\u09BC\u09BE",
          "\u0995\u09CD\u09B0\u09BF\u09AF\u09BC\u09BE\u09AC\u09BF\u09B6\u09C7\u09B7\u09A3",
        ],
      },
      { id: "b1st", topics: ["\u0997\u09A6\u09CD\u09AF-\u09EC"] },
    ],
  },
  {
    day: 12,
    date: "Thu, 12 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09E7: \u09AC\u09C0\u099C\u0997\u09BE\u09A3\u09BF\u09A4\u09BF\u0995 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 \u0993 \u09B8\u09AE\u09BE\u09A8\u09C1\u09AA\u09BE\u09A4",
        ],
      },
      { id: "e1st", topics: ["Passage-14"] },
      { id: "e2nd", topics: ["Suffixes and Prefixes"] },
    ],
  },
  {
    day: 13,
    date: "Fri, 13 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09E7: Practice Problems",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u0985\u09A8\u09C1\u09B8\u09B0\u09CD\u0997",
          "\u09AF\u09CB\u099C\u0995",
          "\u0986\u09AC\u09C7\u0997",
        ],
      },
      {
        id: "b1st",
        topics: [
          "\u0995\u09AC\u09BF\u09A4\u09BE-\u09E7",
          "\u0995\u09AC\u09BF\u09A4\u09BE-\u09E8",
        ],
      },
    ],
  },
  {
    day: 14,
    date: "Sat, 14 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09EC: \u09AA\u09B0\u09BF\u09AE\u09BF\u09A4\u09BF (Part 1)",
        ],
      },
      { id: "e1st", topics: ["Passage-16"] },
      { id: "e2nd", topics: ["Prepositions"] },
    ],
  },
  {
    day: 15,
    date: "Sun, 15 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09EC: \u09AA\u09B0\u09BF\u09AE\u09BF\u09A4\u09BF (Part 2)",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09AC\u09BE\u0995\u09CD\u09AF\u09C7\u09B0 \u0985\u0982\u09B6 \u0993 \u09B6\u09CD\u09B0\u09C7\u09A3\u09BF\u09AC\u09BF\u09AD\u09BE\u0997",
          "\u09AC\u09BE\u0995\u09CD\u09AF\u09C7\u09B0 \u09AC\u09B0\u09CD\u0997",
          "\u0989\u09A6\u09CD\u09A6\u09C7\u09B6\u09CD\u09AF \u0993 \u09AC\u09BF\u09A7\u09C7\u09AF\u09BC",
        ],
      },
      {
        id: "b1st",
        topics: [
          "\u0995\u09AC\u09BF\u09A4\u09BE-\u09E9",
          "\u0995\u09AC\u09BF\u09A4\u09BE-\u09EA",
        ],
      },
    ],
  },
  {
    day: 16,
    date: "Mon, 16 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09EC: Practice Problems",
        ],
      },
      { id: "e1st", topics: ["Passage-17"] },
      { id: "e2nd", topics: ["Connectors / Linking Words"] },
    ],
  },
  {
    day: 17,
    date: "Tue, 17 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09ED: \u09AA\u09B0\u09BF\u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09A8",
        ],
      },
      {
        id: "b2nd",
        topics: [
          "\u09B8\u09B0\u09B2, \u099C\u099F\u09BF\u09B2 \u0993 \u09AF\u09CC\u0997\u09BF\u0995 \u09AC\u09BE\u0995\u09CD\u09AF",
          "\u09AC\u09BE\u0997\u09B0\u09CD\u09A5",
          "\u09AC\u09BE\u0997\u09A7\u09BE\u09B0\u09BE",
        ],
      },
      { id: "b1st", topics: ["\u0995\u09AC\u09BF\u09A4\u09BE-\u09EB"] },
    ],
  },
  {
    day: 18,
    date: "Wed, 18 Mar 2026",
    subjects: [
      {
        id: "math",
        topics: [
          "\u0985\u09A7\u09CD\u09AF\u09BE\u09AF\u09BC-\u09E7\u09ED: Practice Problems",
        ],
      },
      { id: "e1st", topics: ["Passage-18"] },
      { id: "e2nd", topics: ["Punctuation & Capitalization"] },
    ],
  },
  {
    day: 19,
    date: "Thu, 19 Mar 2026",
    subjects: [
      { id: "math", topics: ["Math Mock Practice Test"] },
      {
        id: "b2nd",
        topics: [
          "\u09AA\u09CD\u09B0\u09A4\u09BF\u09B6\u09AC\u09CD\u09A6",
          "\u09AC\u09BF\u09AA\u09B0\u09C0\u09A4 \u09B6\u09AC\u09CD\u09A6",
          "\u09B6\u09AC\u09CD\u09A6\u099C\u09CB\u09A1\u09BC",
          "\u09AC\u09BE\u0995\u09CD\u09AF \u09B8\u0982\u0995\u09CB\u099A\u09A8",
        ],
      },
      { id: "b1st", topics: ["\u0995\u09AC\u09BF\u09A4\u09BE-\u09EC"] },
    ],
  },
  {
    day: 20,
    date: "Fri, 20 Mar 2026",
    subjects: [
      { id: "math", topics: ["Final Math Mock Test"] },
      { id: "e1st", topics: ["Passage-20"] },
      { id: "e2nd", topics: ["Right Form of Verbs"] },
    ],
  },
];

const topicKey = (day, sid, ti) => `d${day}_${sid}_${ti}`;

export default function StudyRoutine() {
  const [checked, setChecked] = useState({});
  const [expanded, setExpanded] = useState({});
  const [activeTab, setActiveTab] = useState("schedule");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sr_checked_v2");
      if (saved) setChecked(JSON.parse(saved));
    } catch (e) {
      console.error("Error loading progress", e);
    }
    const today = new Date();
    const start = new Date("2026-03-01");
    const diff = Math.floor((today - start) / 86400000) + 1;
    const dayNum = Math.min(Math.max(diff, 1), 20);
    setExpanded({ [dayNum]: true });
  }, []);

  const toggle = (k) => {
    const next = { ...checked, [k]: !checked[k] };
    setChecked(next);
    try {
      localStorage.setItem("sr_checked_v2", JSON.stringify(next));
    } catch (e) {
      console.error("Error saving progress", e);
    }
  };

  const toggleDay = (d) => setExpanded((p) => ({ ...p, [d]: !p[d] }));

  const allKeys = [];
  SCHEDULE.forEach((d) =>
    d.subjects.forEach((s) =>
      s.topics.forEach((_, ti) => allKeys.push(topicKey(d.day, s.id, ti))),
    ),
  );
  const totalDone = allKeys.filter((k) => checked[k]).length;
  const totalAll = allKeys.length;
  const overallPct = totalAll ? Math.round((totalDone / totalAll) * 100) : 0;

  const subProg = {};
  Object.keys(SUBJECTS_META).forEach(
    (sid) => (subProg[sid] = { done: 0, total: 0 }),
  );
  SCHEDULE.forEach((d) =>
    d.subjects.forEach((s) =>
      s.topics.forEach((_, ti) => {
        subProg[s.id].total++;
        if (checked[topicKey(d.day, s.id, ti)]) subProg[s.id].done++;
      }),
    ),
  );

  const today2 = new Date();
  const startDate = new Date("2026-03-01");
  const diffFromStart = Math.floor((today2 - startDate) / 86400000);

  const S = {
    root: {
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      width: "100%",
      boxSizing: "border-box",
      padding: "32px 28px 64px",
      background: DK.bg,
      minHeight: "100vh",
      color: DK.text,
    },
    header: {
      background: "linear-gradient(135deg, " + DK.surface + ", #1C1B2E)",
      borderRadius: 20,
      padding: "36px 40px 30px",
      marginBottom: 32,
      position: "relative",
      overflow: "hidden",
      border: "1px solid " + DK.border,
    },
    headerTitle: {
      fontSize: 34,
      fontWeight: 700,
      color: DK.text,
      margin: 0,
      letterSpacing: "-0.5px",
      display: "flex",
      alignItems: "center",
      gap: 14,
    },
    headerSub: {
      color: DK.textMuted,
      fontSize: 15,
      margin: "8px 0 24px",
      fontFamily: "monospace",
      letterSpacing: 1,
    },
    progressTrack: {
      background: "rgba(255,255,255,0.08)",
      borderRadius: 999,
      height: 14,
      marginBottom: 10,
      overflow: "hidden",
    },
    progressFill: function (pct, color) {
      color = color || DK.accent;
      return {
        background: "linear-gradient(90deg, " + color + ", " + color + "BB)",
        borderRadius: 999,
        height: "100%",
        width: pct + "%",
        transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
      };
    },
    progressLabel: {
      display: "flex",
      justifyContent: "space-between",
      color: DK.textMuted,
      fontSize: 14,
      fontFamily: "monospace",
    },
    card: {
      background: DK.card,
      borderRadius: 16,
      marginBottom: 12,
      overflow: "hidden",
      border: "1px solid " + DK.border,
      transition: "border-color 0.2s, box-shadow 0.2s",
    },
    cardToday: {
      border: "2px solid " + DK.orange,
      boxShadow: "0 0 24px rgba(249,115,22,0.15)",
    },
    dayHeader: function (isToday) {
      return {
        padding: "20px 28px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 20,
        background: isToday ? "rgba(249,115,22,0.06)" : "transparent",
        userSelect: "none",
        WebkitUserSelect: "none",
      };
    },
    dayNum: function (complete, isToday, isPast) {
      return {
        width: 56,
        height: 56,
        borderRadius: 14,
        background: complete
          ? DK.greenDark
          : isToday
            ? DK.orange
            : isPast
              ? "#3F3F50"
              : DK.surface,
        color: complete || isToday ? "#FFF" : isPast ? "#A0A0B0" : DK.text,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "monospace",
        fontSize: 20,
        fontWeight: 700,
        flexShrink: 0,
        border:
          "1px solid " +
          (complete ? DK.greenDark : isToday ? DK.orange : DK.borderLight),
      };
    },
    badge: function (bg, c) {
      return {
        background: bg,
        color: c,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 999,
        letterSpacing: 0.5,
        fontFamily: "monospace",
      };
    },
    pill: function (sid) {
      return {
        background: SUBJECTS_META[sid].light,
        color: SUBJECTS_META[sid].color,
        fontSize: 12,
        fontWeight: 600,
        padding: "4px 12px",
        borderRadius: 999,
        border: "1px solid " + SUBJECTS_META[sid].border,
        fontFamily: "monospace",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
      };
    },
    expandBody: {
      padding: "8px 28px 28px",
      borderTop: "1px solid " + DK.border,
    },
    subjectHeader: function (sid) {
      return {
        background: SUBJECTS_META[sid].light,
        border: "1px solid " + SUBJECTS_META[sid].border,
        borderRadius: 10,
        padding: "10px 16px",
        marginBottom: 10,
        display: "flex",
        alignItems: "center",
        gap: 10,
      };
    },
    subjectName: function (sid) {
      return { fontWeight: 700, color: SUBJECTS_META[sid].color, fontSize: 15 };
    },
    topicRow: function (done, sid) {
      return {
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "13px 16px",
        cursor: "pointer",
        borderRadius: 10,
        marginBottom: 7,
        background: done ? SUBJECTS_META[sid].light : "rgba(255,255,255,0.03)",
        border: "1px solid " + (done ? SUBJECTS_META[sid].border : DK.border),
        transition: "all 0.15s",
      };
    },
    checkBox: function (done, sid) {
      return {
        width: 24,
        height: 24,
        borderRadius: 6,
        border:
          "2px solid " + (done ? SUBJECTS_META[sid].color : DK.borderLight),
        background: done ? SUBJECTS_META[sid].color : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transition: "all 0.15s",
      };
    },
    topicText: function (done) {
      return {
        fontSize: 15,
        color: done ? DK.textMuted : DK.text,
        textDecoration: done ? "line-through" : "none",
      };
    },
    sectionCard: {
      background: DK.card,
      borderRadius: 16,
      padding: "28px 32px",
      marginBottom: 18,
      border: "1px solid " + DK.border,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 700,
      margin: "0 0 20px",
      color: DK.text,
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    tabs: { display: "flex", gap: 12, marginBottom: 28 },
    tab: function (active) {
      return {
        flex: 1,
        padding: "14px",
        border: "none",
        borderRadius: 12,
        background: active ? DK.accent : DK.surface,
        color: active ? "#000" : DK.textSecondary,
        fontWeight: 700,
        fontSize: 15,
        cursor: "pointer",
        transition: "all 0.15s",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      };
    },
  };

  return (
    <div style={S.root}>
      <div style={S.header}>
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "rgba(249,115,22,0.06)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -30,
            left: 60,
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "rgba(167,139,250,0.06)",
          }}
        />
        <h1 style={S.headerTitle}>
          <Icons.book size={32} color={DK.accent} />
          20-Day Study Routine
        </h1>
        <p style={S.headerSub}>01 MAR 2026 &rarr; 20 MAR 2026</p>
        <div style={S.progressTrack}>
          <div style={S.progressFill(overallPct, DK.accent)} />
        </div>
        <div style={S.progressLabel}>
          <span>Overall Progress</span>
          <span>
            {totalDone} / {totalAll} topics &middot; {overallPct}%
          </span>
        </div>
      </div>

      <style>
        {
          "\
        @media (min-width: 900px) {\
          .sr-tab-bar  { display: none !important; }\
          .sr-main     { display: flex; gap: 28px; align-items: flex-start; }\
          .sr-schedule { flex: 1; min-width: 0; }\
          .sr-progress { width: 380px; flex-shrink: 0; position: sticky; top: 24px; }\
          .sr-hide-mob { display: block !important; }\
        }\
        @media (max-width: 899px) {\
          .sr-main     { display: block; }\
          .sr-hide-mob { display: none; }\
        }\
      "
        }
      </style>

      <div className="sr-tab-bar" style={S.tabs}>
        <button
          style={S.tab(activeTab === "schedule")}
          onClick={function () {
            setActiveTab("schedule");
          }}
        >
          <Icons.calendar size={16} /> Schedule
        </button>
        <button
          style={S.tab(activeTab === "progress")}
          onClick={function () {
            setActiveTab("progress");
          }}
        >
          <Icons.barChart size={16} /> Progress
        </button>
      </div>

      <div className="sr-main">
        <div
          className={
            "sr-schedule" + (activeTab !== "schedule" ? " sr-hide-mob" : "")
          }
        >
          {SCHEDULE.map(function (dayData) {
            var isExp = !!expanded[dayData.day];
            var dayKeys = [];
            dayData.subjects.forEach(function (s) {
              s.topics.forEach(function (_, ti) {
                dayKeys.push(topicKey(dayData.day, s.id, ti));
              });
            });
            var dayDone = dayKeys.filter(function (k) {
              return checked[k];
            }).length;
            var dayTotal = dayKeys.length;
            var dayPct = dayTotal ? Math.round((dayDone / dayTotal) * 100) : 0;
            var isToday = diffFromStart === dayData.day - 1;
            var isPast = diffFromStart > dayData.day - 1;
            var isDayComplete = dayDone === dayTotal && dayTotal > 0;

            return (
              <div
                key={dayData.day}
                style={Object.assign({}, S.card, isToday ? S.cardToday : {})}
              >
                <div
                  style={S.dayHeader(isToday)}
                  onClick={function () {
                    toggleDay(dayData.day);
                  }}
                >
                  <div style={S.dayNum(isDayComplete, isToday, isPast)}>
                    {String(dayData.day).padStart(2, "0")}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 18,
                          color: DK.text,
                        }}
                      >
                        Day {dayData.day}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          color: DK.textMuted,
                          fontFamily: "monospace",
                        }}
                      >
                        {dayData.date}
                      </span>
                      {isToday && (
                        <span style={S.badge(DK.orange, "#FFF")}>TODAY</span>
                      )}
                      {isDayComplete && (
                        <span style={S.badge(DK.greenDark, "#FFF")}>
                          &check; DONE
                        </span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {dayData.subjects.map(function (s) {
                        var SubIcon = SUBJECT_ICONS[s.id];
                        return (
                          <span key={s.id} style={S.pill(s.id)}>
                            <SubIcon
                              size={13}
                              color={SUBJECTS_META[s.id].color}
                            />
                            {SUBJECTS_META[s.id].name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      flexShrink: 0,
                      marginRight: 4,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: isDayComplete ? DK.green : DK.text,
                        fontFamily: "monospace",
                      }}
                    >
                      {dayPct}%
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: DK.textMuted,
                        fontFamily: "monospace",
                      }}
                    >
                      {dayDone}/{dayTotal}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      transition: "transform 0.3s ease",
                      transform: isExp ? "rotate(180deg)" : "rotate(0deg)",
                      flexShrink: 0,
                    }}
                  >
                    <Icons.chevronDown size={22} color={DK.textMuted} />
                  </div>
                </div>

                <AnimatedExpand open={isExp}>
                  <div style={S.expandBody}>
                    <div style={{ marginBottom: 16, marginTop: 10 }}>
                      <div
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          borderRadius: 999,
                          height: 6,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            background: isDayComplete
                              ? DK.green
                              : isToday
                                ? DK.orange
                                : DK.purple,
                            borderRadius: 999,
                            height: "100%",
                            width: dayPct + "%",
                            transition: "width 0.4s",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginTop: 6,
                          fontSize: 13,
                          color: DK.textMuted,
                          fontFamily: "monospace",
                        }}
                      >
                        <span>Day {dayData.day} Target</span>
                        <span>
                          {dayDone} of {dayTotal} topics complete
                        </span>
                      </div>
                    </div>

                    {isToday && (
                      <div
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(249,115,22,0.1), rgba(245,158,11,0.08))",
                          border: "1px solid rgba(249,115,22,0.25)",
                          borderRadius: 10,
                          padding: "12px 16px",
                          marginBottom: 16,
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <Icons.target size={22} color={DK.orange} />
                        <div>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 14,
                              color: DK.accent,
                            }}
                          >
                            Today&apos;s Target
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: DK.textSecondary,
                              fontFamily: "monospace",
                              marginTop: 2,
                            }}
                          >
                            {dayData.subjects
                              .map(function (s) {
                                return (
                                  SUBJECTS_META[s.id].name +
                                  " (" +
                                  s.topics.length +
                                  (s.topics.length === 1
                                    ? " topic"
                                    : " topics") +
                                  ")"
                                );
                              })
                              .join(" \u00b7 ")}
                          </div>
                        </div>
                      </div>
                    )}

                    {dayData.subjects.map(function (sub) {
                      var meta = SUBJECTS_META[sub.id];
                      var SubIcon = SUBJECT_ICONS[sub.id];
                      var subDone = sub.topics.filter(function (_, ti) {
                        return checked[topicKey(dayData.day, sub.id, ti)];
                      }).length;
                      return (
                        <div key={sub.id} style={{ marginBottom: 16 }}>
                          <div style={S.subjectHeader(sub.id)}>
                            <SubIcon size={18} color={meta.color} />
                            <span style={S.subjectName(sub.id)}>
                              {meta.name}
                            </span>
                            <span
                              style={{
                                marginLeft: "auto",
                                fontSize: 12,
                                color: meta.color,
                                fontFamily: "monospace",
                                opacity: 0.8,
                              }}
                            >
                              {subDone}/{sub.topics.length}
                            </span>
                          </div>
                          {sub.topics.map(function (topic, ti) {
                            var k = topicKey(dayData.day, sub.id, ti);
                            var done = !!checked[k];
                            return (
                              <div
                                key={ti}
                                onClick={function () {
                                  toggle(k);
                                }}
                                style={S.topicRow(done, sub.id)}
                              >
                                <div style={S.checkBox(done, sub.id)}>
                                  {done && (
                                    <Icons.check
                                      size={14}
                                      color="#FFF"
                                      style={{ strokeWidth: 3 }}
                                    />
                                  )}
                                </div>
                                <span style={S.topicText(done)}>{topic}</span>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </AnimatedExpand>
              </div>
            );
          })}

          <div
            style={{
              textAlign: "center",
              padding: "24px 0 0",
              color: DK.textMuted,
              fontSize: 13,
              fontFamily: "monospace",
              letterSpacing: 0.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Icons.rocket size={16} color={DK.textMuted} />
            01 MAR &rarr; 20 MAR 2026 &middot; Keep going!
          </div>
        </div>

        <div
          className={
            "sr-progress" + (activeTab !== "progress" ? " sr-hide-mob" : "")
          }
        >
          <div style={S.sectionCard}>
            <h2 style={S.sectionTitle}>
              <Icons.barChart size={20} color={DK.accent} />
              Subject-wise Progress
            </h2>
            {Object.entries(SUBJECTS_META).map(function (entry) {
              var sid = entry[0],
                meta = entry[1];
              var SubIcon = SUBJECT_ICONS[sid];
              var p = subProg[sid];
              if (!p || p.total === 0) return null;
              var pct = Math.round((p.done / p.total) * 100);
              return (
                <div key={sid} style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 700,
                        color: meta.color,
                        fontSize: 15,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <SubIcon size={16} color={meta.color} />
                      {meta.name}
                    </span>
                    <span
                      style={{
                        color: DK.textMuted,
                        fontSize: 13,
                        fontFamily: "monospace",
                      }}
                    >
                      {p.done}/{p.total} &middot; {pct}%
                    </span>
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      borderRadius: 999,
                      height: 12,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        background: meta.color,
                        borderRadius: 999,
                        height: "100%",
                        width: pct + "%",
                        transition: "width 0.5s",
                      }}
                    />
                  </div>
                </div>
              );
            })}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginTop: 28,
              }}
            >
              {[
                {
                  label: "Total",
                  value: totalAll,
                  icon: <Icons.clipBoard size={22} color={DK.textSecondary} />,
                },
                {
                  label: "Done",
                  value: totalDone,
                  icon: <Icons.checkCircle size={22} color={DK.green} />,
                },
                {
                  label: "Left",
                  value: totalAll - totalDone,
                  icon: <Icons.clock size={22} color={DK.accent} />,
                },
                {
                  label: "Progress",
                  value: overallPct + "%",
                  icon: <Icons.target size={22} color={DK.purple} />,
                },
              ].map(function (s) {
                return (
                  <div
                    key={s.label}
                    style={{
                      background: DK.surface,
                      borderRadius: 12,
                      padding: "20px 16px",
                      textAlign: "center",
                      border: "1px solid " + DK.border,
                    }}
                  >
                    <div
                      style={{
                        marginBottom: 8,
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      {s.icon}
                    </div>
                    <div
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: DK.text,
                        fontFamily: "monospace",
                      }}
                    >
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: DK.textMuted,
                        fontFamily: "monospace",
                        letterSpacing: 0.5,
                        marginTop: 4,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
