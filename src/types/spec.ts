// Candidate markups for author names. A publication's `markUps` maps an
// author's name (exactly as written in `authors`) to one or more of these
// keys. `symbol` is shown right after the name; `description` is shown in
// the legend on the full publication list.
export const AUTHOR_MARKUPS = {
  equalContribution: { symbol: "*", description: "equal contribution" },
  mentorship: { symbol: "†", description: "served in a mentorship capacity" },
} as const;

export type AuthorMarkup = keyof typeof AUTHOR_MARKUPS;

export interface PubEntrySpec {
  paperTitle: string;
  year: number;
  // Plain author names, in order.
  authors: string[];
  // Optional: author name -> markups, e.g. { "Ruishi Zou": ["equalContribution"] }.
  markUps?: Record<string, AuthorMarkup[]>;
  venueType:
    | "Conference"
    | "Journal"
    | "Workshop"
    | "arXiv"
    | "Pending"
    | "Other"
    | "Competition"
    | "Course"
    | "Research";
  inSelectedCollection: boolean;
  // Abbreviation only, e.g. "CHI", "VIS", "TVCG". For Conference and Workshop
  // entries the label adds the year's last two digits: "CHI'26".
  venueShort?: string;
  venueFull: string;
  affiliation?: string;
  awardName?: string;
  awardLink?: string;
  paperLink?: string;
  preprintLink?: string;
  exploreLink?: string;
  codeLink?: string;
  videoLink?: string;
  presentationLink?: string;
  materialLink?: string;
  slidesLink?: string;
  abstractContent?: string;
  teaser?: string;
  teaserInteractive?: string;
}


export interface ProjectCardSpec {
  projectTitle: string;
  awardLink?: string;
  paperLink?: string;
  preprintLink?: string;
  exploreLink?: string;
  codeLink?: string;
  videoLink?: string;
  presentationLink?: string;
  materialLink?: string;
  slidesLink?: string;
  abstractContent?: JSX.Element;
  teaser?: string;
  teaserInteractive?: string;
}

// Props of PersonalInfo (src/modules/info.tsx).
export interface InfoSpec {
  portrait: string;
  name: string;
  affiliation?: string;
  personalStatement: JSX.Element;
  morePersonalStatement: JSX.Element;
  googleScholar?: string;
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
  weibo?: string;
  orcid?: string;
  location?: string;
}

// Facts about you, from public/data/profile.json: the fact fields of InfoSpec
// (passed straight to PersonalInfo) plus fields used only in the JSON-LD that
// scripts/generate-jsonld.ts builds. Links other than email go into JSON-LD.
export type ProfileSpec = Pick<
  InfoSpec,
  | "name"
  | "affiliation"
  | "location"
  | "googleScholar"
  | "orcid"
  | "github"
  | "linkedin"
  | "twitter"
  | "weibo"
  | "email"
> & {
  givenName: string;
  familyName: string;
  title: string;
  // Short bio for search and answer engines; not shown on the page.
  summary: string;
  affiliationUrl?: string;
  groups: { name: string; url?: string }[];
  education: string[];
  // Research areas for JSON-LD; the homepage's "Interests" line is written separately.
  interests: string[];
};
