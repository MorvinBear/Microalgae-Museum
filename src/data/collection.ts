/**
 * The Collection — MoMa's online museum wall.
 *
 * Each entry becomes a tile on /collection/ and its own page at /collection/<slug>/.
 * To add one: drop an image somewhere under src/assets/ and add an entry here with
 * `image` set to the path *relative to src/assets/* (e.g. "hero/phacus.jpg").
 *
 * Keep every fact true and checkable — this doubles as an educational resource.
 * Image rights are the site-wide collective line (see COLLECTION_CREDIT); we don't
 * assert a per-image photographer we can't verify.
 */
export interface CollectionEntry {
  slug: string;
  /** Display name of the organism / exhibit. */
  name: string;
  /** Path under src/assets/, e.g. "hero/phacus.jpg". */
  image: string;
  /** Honest alt text for the image. */
  alt: string;
  /** One curiosity hook — the "wonder fact". */
  wonderFact: string;
  /** A short, accurate paragraph of the science. */
  science: string;
  /** Slugs of related entries to cross-link. */
  related?: string[];
}

/** Shared rights line shown on every collection page (mirrors the site footer). */
export const COLLECTION_CREDIT =
  "Images © Steve Gschmeissner, Frank Fox, Alex Thomson, and the Museum of Microalgae. Reused under CC BY-NC.";

export const collection: CollectionEntry[] = [
  {
    slug: "phacus",
    name: "Phacus",
    image: "hero/phacus.jpg",
    alt: "Phacus — a spiralling green microalga — glowing against black.",
    wonderFact:
      "It rows through pond water with a single whip-like flagellum, its body twisted like a green leaf caught mid-spin.",
    science:
      "Phacus is a euglenoid: a single-celled freshwater alga. Like its relative Euglena it photosynthesises with green chloroplasts, but it can also take up nutrients from the water around it. Its rigid, flattened, spiralled shape is held by a system of protein strips called the pellicle, and it stores energy as paramylon — a starch-like carbohydrate found only in euglenoids.",
    related: ["volvox", "dark-field"],
  },
  {
    slug: "volvox",
    name: "Volvox",
    image: "hero/volvox-clean.jpg",
    alt: "A Volvox colony — green spheres within spheres — glowing on black.",
    wonderFact:
      "Each green sphere isn't one organism but a colony of hundreds to thousands of cells swimming together — with daughter colonies growing inside.",
    science:
      "Volvox is a colonial green alga. Its cells each carry two flagella and sit embedded in a hollow ball of glycoprotein, beating in coordination to roll the whole colony toward light. It's a classic model for the evolution of multicellularity: Volvox separates its cells into somatic (body) and reproductive roles — one of the simplest living things to divide labour this way.",
    related: ["phacus", "snow-algae"],
  },
  {
    slug: "dinoflagellate",
    name: "Dinoflagellate",
    image: "about/dinoflagellate.jpg",
    alt: "A rose-pink dinoflagellate seen under a scanning electron microscope.",
    wonderFact:
      "Armoured in plates of cellulose and steered by two flagella beating in different directions, many dinoflagellates spin as they swim.",
    science:
      "Dinoflagellates are single-celled algae found through fresh and salt water. Many wear a theca of cellulose plates and carry two flagella — one in a groove around the cell, one trailing behind — which gives them a characteristic whirling motion. The group includes photosynthetic species, the bioluminescent algae behind glowing seas, and the species responsible for some harmful 'red tide' blooms.",
    related: ["sea-sparkle", "electron-beam"],
  },
  {
    slug: "sea-sparkle",
    name: "Sea-Sparkle (Noctiluca)",
    image: "exhibits/02-bioluminescent-sea-sparkle.png",
    alt: "Bioluminescent Sea-Sparkle exhibit glowing blue in the dark.",
    wonderFact:
      "Disturb the water at night and it flashes blue — a chemical burst that startles whatever is trying to eat it.",
    science:
      "Noctiluca scintillans is a large dinoflagellate that makes light through a reaction between a molecule called luciferin and the enzyme luciferase. When jostled by a wave, a boat or a swimmer, it flashes — the cause of the glowing surf seen on some coastlines. In daylight, dense blooms can tint the sea pink or red.",
    related: ["dinoflagellate", "local-waters"],
  },
  {
    slug: "snow-algae",
    name: "Red snow algae",
    image: "exhibits/13-scottish-red-snow-algae.jpeg",
    alt: "A patch of pink-tinted snow coloured by red snow algae.",
    wonderFact:
      "Find a patch of pink 'watermelon snow' on a Scottish mountain and you're standing on a bloom of microalgae.",
    science:
      "Snow algae — long known under the name Chlamydomonas nivalis — live in melting snowfields. To survive intense alpine light they build up red carotenoid pigments that shield their green chlorophyll, turning the snow pink. Because the darker patches absorb more sunlight, the algae can speed up local melting around them.",
    related: ["volvox", "living-library"],
  },
  {
    slug: "diatoms",
    name: "Diatoms",
    image: "exhibits/01-diatom-origami-workshop.jpeg",
    alt: "A table of colourful paper diatom origami at a MoMa workshop.",
    wonderFact:
      "Diatoms build glass houses — cell walls of silica patterned with holes so fine the early microscope couldn't resolve them.",
    science:
      "Diatoms encase themselves in a frustule: a two-part cell wall made of silica (glass), often ornamented with astonishingly regular geometric pores. They are among the ocean's most important photosynthesisers, producing a large share of the oxygen we breathe. At MoMa, folding paper models of these frustules is a way to feel their geometry by hand.",
    related: ["electron-beam", "living-library"],
  },
  {
    slug: "electron-beam",
    name: "Under the electron beam",
    image: "exhibits/10-scanning-electron-microscopy.jpeg",
    alt: "A microalga imaged in fine detail by scanning electron microscopy.",
    wonderFact:
      "Swap light for a beam of electrons and a cell's surface resolves down to ridges and pores finer than any wavelength of visible light could show.",
    science:
      "A scanning electron microscope sweeps a focused beam of electrons across a specimen and builds an image from the electrons that scatter back. Because electrons have far shorter wavelengths than visible light, the SEM reveals surface detail — the sculpting of a diatom frustule, the plates of a dinoflagellate — well beyond an optical microscope's reach.",
    related: ["diatoms", "dinoflagellate"],
  },
  {
    slug: "dark-field",
    name: "A living drop, under dark-field",
    image: "about/dunkelfeld.jpg",
    alt: "Microalgae glowing like stars under dark-field microscopy.",
    wonderFact:
      "Lit from the side against a black background, otherwise-transparent cells blaze like stars — the trick that makes so many microalgae portraits glow.",
    science:
      "Dark-field microscopy blocks direct light so that only light scattered by the specimen reaches the lens. Translucent microalgae, nearly invisible under ordinary brightfield light, suddenly shine against a black field. It's a favourite technique for living, unstained cells — and the reason so many of these portraits seem to float in darkness.",
    related: ["phacus", "electron-beam"],
  },
  {
    slug: "living-library",
    name: "A living library of algae",
    image: "exhibits/03-scotland-collection.jpg",
    alt: "Rows of algal cultures from a Scottish culture collection under the microscope.",
    wonderFact:
      "Some algal strains kept in Scotland have been maintained in culture for decades, passed from flask to flask.",
    science:
      "The Culture Collection of Algae and Protozoa (CCAP), based at the Scottish Association for Marine Science in Oban, safeguards thousands of strains of algae and protozoa as a national resource for research and industry. Collections like it are living libraries — biodiversity kept alive in flasks so scientists can return to the very same organism years later.",
    related: ["local-waters", "diatoms"],
  },
  {
    slug: "power-cells",
    name: "Algae that make electricity",
    image: "exhibits/04-photosynthetic-power-cells.jpeg",
    alt: "A biophotovoltaic device powered by living photosynthetic microalgae.",
    wonderFact:
      "Photosynthesising algae leak a trickle of electrons — enough, in the right device, to power a small clock.",
    science:
      "In biophotovoltaic cells, living photosynthetic microbes such as algae and cyanobacteria release electrons that can be collected as a small electric current. The power is tiny, but the idea — clean electricity from nothing but light, water and microbes — is an active research area, including work at the University of Cambridge.",
    related: ["future-home", "ingredients"],
  },
  {
    slug: "ingredients",
    name: "Algae you can eat",
    image: "exhibits/11-microalgal-bites.jpeg",
    alt: "Microalgal bakes and bites laid out for tasting at the museum.",
    wonderFact:
      "Chlorella can stand in for egg and dairy in a brownie — and at the first MoMa, people tried it.",
    science:
      "Microalgae such as Chlorella and Spirulina are protein-rich and grown commercially as food ingredients. At the first Museum of Microalgae, Algenuity supplied brownies, cupcakes and flapjacks that used Chlorella in place of egg and dairy, letting visitors taste microalgae for themselves.",
    related: ["power-cells", "future-home"],
  },
  {
    slug: "monitoring",
    name: "Open-source plankton imaging",
    image: "exhibits/06-environmental-monitoring.png",
    alt: "An open-source PlanktoScope imaging instrument used for environmental monitoring.",
    wonderFact:
      "A microscope you can build yourself can photograph and count the plankton in a drop of seawater, almost automatically.",
    science:
      "The PlanktoScope is an open-source, low-cost imaging instrument that pumps a water sample past a camera to photograph and classify the plankton inside. Tools like it put quantitative monitoring of microalgae — the base of aquatic food webs — within reach of schools, citizen scientists and small labs.",
    related: ["local-waters", "living-library"],
  },
  {
    slug: "future-home",
    name: "Microalgae at home",
    image: "exhibits/08-future-home-systems.png",
    alt: "A concept for a home microalgae cultivation system.",
    wonderFact:
      "A sunlit tank of algae on a balcony can, in principle, grow food and soak up carbon dioxide at the same time.",
    science:
      "Photobioreactors grow microalgae in controlled light, water and nutrients. Researchers and designers are exploring small-scale versions for the home and the building facade — systems that could produce food or ingredients, capture carbon dioxide, and bring living algae into everyday spaces.",
    related: ["ingredients", "power-cells"],
  },
  {
    slug: "local-waters",
    name: "Samples from local waters",
    image: "exhibits/12-samples-local-waters.jpg",
    alt: "Jars of water samples collected from local lochs and shores.",
    wonderFact:
      "A single jar of pond or sea water can hold dozens of species of microalgae you'd never see with the naked eye.",
    science:
      "Much of the microalgal world is hiding in plain sight. Scooping a sample from a local loch, rockpool or puddle and putting it under a microscope reveals a living community — diatoms, green algae, dinoflagellates and more — shifting with the seasons and the chemistry of the water.",
    related: ["monitoring", "sea-sparkle"],
  },
];
