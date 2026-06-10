/**
 * The exhibits shown in the gallery.
 *
 * To add a new exhibit: drop its image in src/assets/exhibits/ and add an entry
 * here. `image` is just the filename within that folder. Order here = order shown.
 * `slug` (optional) links the tile through to a matching entry in the online
 * Collection (src/data/collection.ts).
 */
export interface Exhibit {
  image: string;
  title: string;
  blurb?: string;
  slug?: string;
}

export const exhibits: Exhibit[] = [
  { image: "02-bioluminescent-sea-sparkle.png", title: "Bioluminescent Sea-Sparkle", slug: "sea-sparkle" },
  { image: "10-scanning-electron-microscopy.jpeg", title: "Scanning Electron Microscopy", slug: "electron-beam" },
  { image: "01-diatom-origami-workshop.jpeg", title: "Diatom Origami Workshop", slug: "diatoms" },
  { image: "13-scottish-red-snow-algae.jpeg", title: "Scottish Red Snow Algae", slug: "snow-algae" },
  { image: "07-look-through-microscopes.jpg", title: "Look Through Microscopes" },
  { image: "04-photosynthetic-power-cells.jpeg", title: "Photosynthetic Electric Power Cells", slug: "power-cells" },
  { image: "03-scotland-collection.jpg", title: "Diverse Cultures Under the Microscope", slug: "living-library" },
  { image: "09-biodesign-pieces.png", title: "BioDesign Pieces" },
  { image: "06-environmental-monitoring.png", title: "Open-Source Environmental Monitoring", slug: "monitoring" },
  { image: "05-microalgal-ingredients.png", title: "Microalgal Ingredients", slug: "ingredients" },
  { image: "11-microalgal-bites.jpeg", title: "Microalgal Bites", slug: "ingredients" },
  { image: "08-future-home-systems.png", title: "Future Home Microalgae Systems", slug: "future-home" },
  { image: "12-samples-local-waters.jpg", title: "Samples From Local Waters", slug: "local-waters" },
  { image: "14-microalgal-bioarchitecture.png", title: "Microalgal Bioarchitecture" },
];
