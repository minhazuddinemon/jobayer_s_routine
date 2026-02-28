import re
from pathlib import Path

file_path = Path("/home/minhaz/Coding/Web_dev/routine/src/App.jsx")
content = file_path.read_text(encoding="utf-8")

new_schedule = """const SCHEDULE = [
  {
    day: 1,
    date: "Sun, 01 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০২: সেট ও ফাংশন"] },
      { id: "b2nd", topics: ["ধ্বনি ও বর্ণ", "স্বরধ্বনি"] },
      { id: "b1st", topics: ["গদ্য-১"] },
    ],
  },
  {
    day: 2,
    date: "Mon, 02 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০২: Practice Problems"] },
      { id: "e1st", topics: ["Passage-1"] },
      { id: "e2nd", topics: ["Gap Filling with Clues"] },
    ],
  },
  {
    day: 3,
    date: "Tue, 03 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৩: বীজগাণিতিক রাশি (Part 1)"] },
      { id: "b2nd", topics: ["ব্যঞ্জনধ্বনি", "বর্ণের উচ্চারণ"] },
      { id: "b1st", topics: ["গদ্য-২"] },
    ],
  },
  {
    day: 4,
    date: "Wed, 04 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৩: বীজগাণিতিক রাশি (Part 2)"] },
      { id: "e1st", topics: ["Passage-2"] },
      { id: "e2nd", topics: ["Substitution Table"] },
    ],
  },
  {
    day: 5,
    date: "Thu, 05 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৩: Practice Problems"] },
      { id: "b2nd", topics: ["শব্দ ও পদের গঠন", "উপসর্গ দিয়ে শব্দ গঠন"] },
      { id: "b1st", topics: ["গদ্য-৩"] },
    ],
  },
  {
    day: 6,
    date: "Fri, 06 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৮: বৃত্ত (Part 1)"] },
      { id: "e1st", topics: ["Passage-4"] },
      { id: "e2nd", topics: ["Right form of Verbs"] },
    ],
  },
  {
    day: 7,
    date: "Sat, 07 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৮: বৃত্ত (Part 2)"] },
      { id: "b2nd", topics: ["প্রত্যয় দিয়ে শব্দ গঠন", "সমাস প্রক্রিয়ায় শব্দ গঠন"] },
      { id: "b1st", topics: ["গদ্য-৪"] },
    ],
  },
  {
    day: 8,
    date: "Sun, 08 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৮: Practice Problems"] },
      { id: "e1st", topics: ["Passage-9"] },
      { id: "e2nd", topics: ["Changing Sentences"] },
    ],
  },
  {
    day: 9,
    date: "Mon, 09 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৯: ত্রিকোণমিতিক অনুপাত (Part 1)"] },
      { id: "b2nd", topics: ["শব্দের শ্রেণিবিভাগ", "বিশেষ্য", "সর্বনাম"] },
      { id: "b1st", topics: ["গদ্য-৫"] },
    ],
  },
  {
    day: 10,
    date: "Tue, 10 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৯: ত্রিকোণমিতিক অনুপাত (Part 2)"] },
      { id: "e1st", topics: ["Passage-11"] },
      { id: "e2nd", topics: ["Tag Questions"] },
    ],
  },
  {
    day: 11,
    date: "Wed, 11 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-০৯: Practice Problems"] },
      { id: "b2nd", topics: ["বিশেষণ", "ক্রিয়া", "ক্রিয়াবিশেষণ"] },
      { id: "b1st", topics: ["গদ্য-৬"] },
    ],
  },
  {
    day: 12,
    date: "Thu, 12 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১১: বীজগাণিতিক অনুপাত ও সমানুপাত"] },
      { id: "e1st", topics: ["Passage-14"] },
      { id: "e2nd", topics: ["Suffixes and Prefixes"] },
    ],
  },
  {
    day: 13,
    date: "Fri, 13 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১১: Practice Problems"] },
      { id: "b2nd", topics: ["অনুসর্গ", "যোজক", "আবেগ"] },
      { id: "b1st", topics: ["কবিতা-১", "কবিতা-২"] },
    ],
  },
  {
    day: 14,
    date: "Sat, 14 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১৬: পরিমিতি (Part 1)"] },
      { id: "e1st", topics: ["Passage-16"] },
      { id: "e2nd", topics: ["Prepositions"] },
    ],
  },
  {
    day: 15,
    date: "Sun, 15 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১৬: পরিমিতি (Part 2)"] },
      { id: "b2nd", topics: ["বাক্যের অংশ ও শ্রেণিবিভাগ", "বাক্যের বর্গ", "উদ্দেশ্য ও বিধেয়"] },
      { id: "b1st", topics: ["কবিতা-৩", "কবিতা-৪"] },
    ],
  },
  {
    day: 16,
    date: "Mon, 16 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১৬: Practice Problems"] },
      { id: "e1st", topics: ["Passage-17"] },
      { id: "e2nd", topics: ["Connectors / Linking Words"] },
    ],
  },
  {
    day: 17,
    date: "Tue, 17 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১৭: পরিসংখ্যান"] },
      { id: "b2nd", topics: ["সরল, জটিল ও যৌগিক বাক্য", "বাগর্থ", "বাগধারা"] },
      { id: "b1st", topics: ["কবিতা-৫"] },
    ],
  },
  {
    day: 18,
    date: "Wed, 18 Mar 2026",
    subjects: [
      { id: "math", topics: ["অধ্যায়-১৭: Practice Problems"] },
      { id: "e1st", topics: ["Passage-18"] },
      { id: "e2nd", topics: ["Punctuation & Capitalization"] },
    ],
  },
  {
    day: 19,
    date: "Thu, 19 Mar 2026",
    subjects: [
      { id: "math", topics: ["Math Mock Practice Test"] },
      { id: "b2nd", topics: ["প্রতিশব্দ", "বিপরীত শব্দ", "শব্দজোড়", "বাক্য সংকোচন"] },
      { id: "b1st", topics: ["কবিতা-৬"] },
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
];"""

new_content = re.sub(r'const SCHEDULE = \[.*?\];', new_schedule, content, flags=re.DOTALL)
file_path.write_text(new_content, encoding="utf-8")
print("Replaced successfully!")
