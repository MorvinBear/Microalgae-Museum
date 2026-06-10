/** Site-wide constants. */

export const HELLO_EMAIL = "hello@microalgaemuseum.com";

/**
 * The Cloudflare Worker endpoint that receives form submissions as JSON.
 * Leave empty until the Worker is deployed — forms then fall back to opening
 * the visitor's email app with everything pre-filled.
 */
export const FORMS_ENDPOINT = "";

/**
 * The peer-reviewed, published account of the first MoMa — our strongest piece
 * of third-party validation. All headline numbers below trace to it.
 * Microalgae Museum (MiMu): a new platform for interactive algal science and
 * outreach, Applied Phycology (Taylor & Francis), 2025.
 */
export const PAPER_URL =
  "https://www.tandfonline.com/doi/full/10.1080/26388081.2025.2590754";
export const PAPER_CITATION = "Applied Phycology (2025)";

/** Headline impact numbers — every one documented in the paper above. */
export const IMPACT: { value: string; label: string }[] = [
  { value: "300+", label: "visitors in a single day" },
  { value: "30+", label: "interactive exhibits" },
  { value: "19", label: "partner institutions" },
  { value: "35+", label: "contributors" },
];

/**
 * Real partner & contributor institutions, ordered high-profile first (the
 * social-proof hierarchy: recognisable names do the most work). Drawn from the
 * project's 19 named partner organisations.
 */
export const FEATURED_PARTNERS: string[] = [
  "University of Cambridge",
  "University of Edinburgh",
  "Scottish Association for Marine Science",
  "Culture Collection of Algae and Protozoa",
  "Royal Botanic Garden Edinburgh",
  "University of Strathclyde",
  "University of Exeter",
  "University of the Highlands and Islands",
  "Glasgow Botanic Gardens",
  "Algenuity",
  "Scottish Sea Farms",
];
