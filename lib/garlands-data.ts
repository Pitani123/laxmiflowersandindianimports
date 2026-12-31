// Garlands Data - Edit this file to change garland names, prices, sizes, and extras
// =================================================================================

export interface GarlandSize {
  id: string
  label: string
  priceInCents: number // Price in cents (e.g., 2500 = $25.00)
}

export interface GarlandExtra {
  id: string
  name: string
  priceInCents: number // Additional price in cents
}

export interface Garland {
  id: string
  name: string // Change this to update the garland name
  description: string
  images: string[] // Array of image URLs (supports multiple images)
  videoUrl?: string // Optional video URL for future use
  sizes: GarlandSize[] // Available sizes with prices
  availableExtras?: string[]
  category?: string // Optional category for filtering (e.g., "wedding-accessories")
  //availableExtras: string[] // IDs of extras that can be added
}

// =================================================================================
// EXTRAS - Add or modify extras here
// =================================================================================
export const garlandExtras: GarlandExtra[] = [
  { id: "pearls", name: "Pearls", priceInCents: 500 }, // $5.00
  { id: "gold-beads", name: "Gold Beads", priceInCents: 800 }, // $8.00
  { id: "silver-beads", name: "Silver Beads", priceInCents: 700 }, // $7.00
  { id: "crystals", name: "Crystals", priceInCents: 1000 }, // $10.00
  { id: "ribbons", name: "Ribbons", priceInCents: 300 }, // $3.00
  { id: "extra-flowers", name: "Extra Flowers", priceInCents: 1200 }, // $12.00
]

// =================================================================================
// DEFAULT SIZES - USA-Made Wedding Garlands (3ft, 4ft, 5ft)
// =================================================================================
export const defaultSizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // $100.00
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // $110.00
  { id: "5ft", label: "5 ft", priceInCents: 12000 }, // $120.00
]

export const garland_002_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_003_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 13000 }, // $130.00
  { id: "4ft", label: "4 ft", priceInCents: 15000 }, // $150.00
  { id: "5ft", label: "5 ft", priceInCents: 17000 }, // $170.00
]

export const garland_004_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_005_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $100.00
  { id: "5ft", label: "5 ft", priceInCents: 11000 }, // $110.00
]

export const garland_006_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 17000 }, // $170.00
  { id: "5ft", label: "5 ft", priceInCents: 20000 }, // $200.00
]

export const garland_009_Sizes: GarlandSize[] = [
  { id: "3ft", label: "3 ft", priceInCents: 8500 }, // $85.00
  { id: "4ft", label: "4 ft", priceInCents: 9000 }, // $90.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_010_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $125.00
]

export const garland_011_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_012_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // $100.00
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // $110.00
  { id: "5ft", label: "5 ft", priceInCents: 11500 }, // $115.00
]

export const garland_013_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 13000 }, // $130.00
  { id: "4ft", label: "4 ft", priceInCents: 14000 }, // $140.00
  { id: "5ft", label: "5 ft", priceInCents: 15000 }, // $150.00
]

export const garland_014_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9500 }, // $100.00
  { id: "4ft", label: "4 ft", priceInCents: 10500 }, // $105.00
  { id: "5ft", label: "5 ft", priceInCents: 11000 }, // $110.00
]

export const garland_015_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9500 }, // $95.00
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $100.00
  { id: "5ft", label: "5 ft", priceInCents: 10500 }, // $105.00
]

export const garland_016_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_017_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 8500 }, // $85.00
  { id: "4ft", label: "4 ft", priceInCents: 9000 }, // $90.00
  { id: "5ft", label: "5 ft", priceInCents: 9500 }, // $95.00
]

export const garland_018_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9500 }, // $95.00
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $100.00
  { id: "5ft", label: "5 ft", priceInCents: 10500 }, // $105.00
]

export const garland_019_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_020_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_021_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_022_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_023_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 11000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 13000 }, // $130.00
]

export const garland_024_Sizes: GarlandSize[] = [
 // { id: "3ft", label: "3 ft", priceInCents: 9000 }, // $90.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_025_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 11000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $125.00
]

export const garland_026_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 12000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 14000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 15000 }, // $130.00
]

export const garland_027_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // $110.00
  { id: "5ft", label: "5 ft", priceInCents: 11500 }, // $115.00
]

export const garland_028_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9500 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 10500 }, // $130.00
]

export const garland_029_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 11000 }, // $130.00
]

export const garland_030_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 12000 }, // $130.00
]

export const garland_031_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 13000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 15000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 17000 }, // $130.00
]

export const garland_032_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 13000 }, // $130.00
  { id: "5ft", label: "5 ft", priceInCents: 14000 }, // $140.00
]

export const garland_033_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 13000 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 14000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 15000 }, // Update price later
]

export const garland_034_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 12000 }, // Update price later
]

export const garland_035_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 13000 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 14000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 15000 }, // Update price later
]

export const garland_036_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9500 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 10500 }, // Update price later
]

export const garland_037_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 10000 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 11000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 12000 }, // Update price later
]

export const garland_038_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // Update price later
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // Update price later
  { id: "5ft", label: "5 ft", priceInCents: 11000 }, // Update price later
]

export const garland_039_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 9000 }, // $95.00
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $100.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $105.00
]

export const garland_040_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 9500 }, // $95.00
  { id: "5ft", label: "5 ft", priceInCents: 10000 }, // $100.00
]

export const garland_041_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 6000 }, // $60.00
  { id: "4ft", label: "4 ft", priceInCents: 7000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 8000 }, // $130.00
]

export const garland_042_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 11000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 11500 }, // $115.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $125.00
]

export const garland_043_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 11000 }, // $110.00
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $120.00
  { id: "5ft", label: "5 ft", priceInCents: 13000 }, // $130.00
]

export const garland_044_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 16000 }, // $160.00
  { id: "4ft", label: "4 ft", priceInCents: 18000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 20000 }, // $200.00
]

export const garland_045_Sizes: GarlandSize[] = [
  //{ id: "3ft", label: "3 ft", priceInCents: 16000 }, // $160.00
  { id: "4ft", label: "4 ft", priceInCents: 18000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 20000 }, // $200.00
]

export const garland_046_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $200.00
]

export const garland_047_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $200.00
]

export const garland_048_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 10000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 10500 }, // $200.00
]

export const garland_049_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 21000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 22500 }, // $200.00
]

export const garland_050_Sizes: GarlandSize[] = [
  { id: "4ft", label: "4 ft", priceInCents: 12000 }, // $180.00
  { id: "5ft", label: "5 ft", priceInCents: 12500 }, // $200.00
]

// =================================================================================
// GARLANDS - Named as Garland_001, Garland_002, etc.
// =================================================================================
export const garlands: Garland[] = [
  {
    id: "garland-001",
    name: "LFUSWG001",
    description: "Lotus and Baby's Breath Garland",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.15%20PM-Bo0UPqLUzxI0lEXKT8L3McGaZxX0Uy.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.15%20PM%20%281%29-xIoAWCrxPugzCsgeezBJdmCm9jq2cX.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.12%20PM-H2GwvJAEtRKxiib7U2qRcl4BkgN2XQ.jpeg"
    ],
    sizes: defaultSizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads", "crystals"],  
  },
  {
    id: "garland-002",
    name: "LFUSWG002",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%2012.09.42%20PM-a27IxFbItgoF11FmjzkXkeQvVuSMET.jpeg"],
    sizes: garland_002_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads", "crystals", "extra-flowers"],
  },
  {
    id: "garland-003",
    name: "LFUSWG003",
    description: "Carnations, Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.26%20PM-GvnZbx7l2HPTlDcRz4L8pUlFgdiAli.jpeg"],
    sizes: garland_003_Sizes
    //availableExtras: ["pearls", "gold-beads", "crystals"],
  },
  {
    id: "garland-004",
    name: "LFUSWG004",
    description: "Mums, Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.11%20PM-mBKW1Oh3L9uZKxzsz5LpWYY9rgKhhX.jpeg"],
    sizes: garland_004_Sizes
    //availableExtras: ["gold-beads", "crystals", "extra-flowers"],
  },
  {
    id: "garland-006",
    name: "LFUSWG005",
    description: "Orchids and Roses Garland",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.16%20PM%20%281%29-Dp9B4gguX5sKEDAsfDHKvbcKxjcoyq.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.16%20PM-eA7YiPwunz9NbuDB4rSHo5kzTwuYbc.jpeg"
    ],
    sizes: garland_006_Sizes
    //availableExtras: ["pearls", "crystals", "ribbons"],
  },
  {
    id: "garland-007",
    name: "LFUSWG006",
    description: "Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.25%20PM-iUVruhGktLurBvZZHIgQIEDG6Op2hU.jpeg"],
    sizes: garland_002_Sizes
    //availableExtras: ["pearls", "silver-beads", "crystals"],
  },
  {
    id: "garland-008",
    name: "LFUSWG007",
    description: "Carnation and Baby's Breah Garland",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.39.38%20PM-oUACy734hgrNcq15g94BEUaazGKnC7.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%2012.10.55%20PM-cFxS32IXNf000iVsQ5JdSV02iPQ3ax.jpeg"
    ],
    sizes: garland_002_Sizes
    //availableExtras: ["pearls", "silver-beads", "crystals"],
  },
  {
    id: "garland-009",
    name: "LFUSWG008",
    description: "Carnations Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.13%20PM-2uBT8GQnOFJHfsMvg8te9bnsPQaP0G.jpeg"],
    sizes: garland_009_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads", "crystals"],
  },
  {
    id: "garland-010",
    name: "LFUSWG009",
    description: "Roses, Mums, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.16%20PM%20%283%29-SpGaAjL4J3ZsRPeWLacnWbqthoDPmg.jpeg"],
    sizes: garland_010_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads", "crystals"],
  },
  {
    id: "garland-011",
    name: "LFUSWG010",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.40.57%20PM-O272fb5TYnmPvfkhvqbJSwvYGKxWNj.jpeg"],
    sizes: garland_011_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads", "crystals"],
  },
  {
    id: "garland-012",
    name: "LFUSWG011",
    description: "Roses, Mums, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%2012.10.19%20PM-pwvqSJRRHMTvy5QgOUkOHMyCD8hMFZ.jpeg"],
    sizes: garland_012_Sizes
    //availableExtras: ["pearls", "gold-beads", "crystals"],
  },
  {
    id: "garland-013",
    name: "LFUSWG012",
    description: "Lotus, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%2012.11.59%20PM-skTbPskt4lrHvbaBOXQFH4Bw0Tl97X.jpeg"],
    sizes: garland_013_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads"],
  },
  {
    id: "garland-014",
    name: "LFUSWG013",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.17%20PM-VNYnHnuVcGacKNBP70do7lIgQ3XVpC.jpeg"],
    sizes: garland_014_Sizes
    //availableExtras: ["pearls", "silver-beads", "crystals", "ribbons"],
  },
  {
    id: "garland-015",
    name: "LFUSWG014",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%204.48.16%20PM%20%282%29-yTpMhtenXfarEaNWZEIVn9EhLOaQbf.jpeg"],
    sizes: garland_015_Sizes
    //availableExtras: ["pearls", "gold-beads", "silver-beads"],
  },
  {
    id: "garland-016",
    name: "LFUSWG015",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-13%20at%2012.13.05%20PM-0r9TxlcHuUhxhVlJeyVkLfyGGKhcwR.jpeg"],
    sizes: garland_016_Sizes
    //availableExtras: ["pearls", "silver-beads", "crystals", "ribbons"],
  },
  {
    id: "garland-017",
    name: "LFUSWG016",
    description: "Mums, Carnations and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%285%29-3ASv17bdEIyFzqUqK0DVFZdRlimXeV.jpeg"],
    sizes: garland_017_Sizes
  },
  {
    id: "garland-018",
    name: "LFUSWG017",
    description: "Roses, Mums and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%286%29-F2RY8w57qRjrlB0S02Coo4zARAlSXY.jpeg"],
    sizes: garland_018_Sizes
  },
  {
    id: "garland-019",
    name: "LFUSWG018",
    description: "Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM-P9f7xipVyz0MsqKU8qp4igjfeWEwyk.jpeg"],
    sizes: garland_019_Sizes
  },
  {
    id: "garland-020",
    name: "LFUSWG019",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%283%29-mp4CxRYuSbIPUKYRqoaLMa7Mqgia9X.jpeg"],
    sizes: garland_020_Sizes
  },
  {
    id: "garland-021",
    name: "LFUSWG020",
    description: "Roses, and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%281%29-tlxYUbXiHBdOTnscI6YwTuNQAsoINv.jpeg"],
    sizes: garland_021_Sizes
  },
  {
    id: "garland-022",
    name: "LFUSWG021",
    description: "Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%284%29-WwxEa0IHWKL2Z2TVENnsjENGTA2Miv.jpeg"],
    sizes: garland_022_Sizes
  },

  {
    id: "garland-024",
    name: "LFUSWG022",
    description: "Pink and Red Roses with Baby's Breath Double Garland",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-29%20at%209.44.38%20PM%20%283%29-i1gmWws6BoBwLwNmTIytZqjLn517GH.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-29%20at%209.44.38%20PM%20%282%29-h8wwyeSeHKo46xrKCVUV7xosqokoqU.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.19%20AM%20%281%29-hCmULtwCVsChoZgffXVXn5dXNrT7Vi.jpeg"
    ],
    sizes: garland_024_Sizes
  },
  {
    id: "garland-025",
    name: "LFUSWG023",
    description: "Red Roses and Baby's Breath Garland with Pearl Accents",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-29%20at%209.44.37%20PM%20%281%29-WxtA9S5FUJNGGU7y6kwPUzgLje3BLX.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.18%20AM%20%285%29-1BpenkKSC0rREU8LO7grtD3njQeR6R.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-19%20at%202.49.05%20PM%20%282%29-e5iER1npLDVycCCjGCjS0ohG1ROEse.jpeg"
    ],
    sizes: garland_025_Sizes
  },

  {
    id: "garland-026",
    name: "LFUSWG024",
    description: "Pink Lotus and Baby's Breath Double Garland with Pearl Tassels",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-29%20at%209.46.06%20PM%20%281%29-DmsRYuiqrwbqJBDgA5hlh0ofJpg55Z.jpeg"],
    sizes: garland_026_Sizes
  },

  {
    id: "garland-027",
    name: "LFUSWG025",
    description: "Pink Roses with Baby's Breath Garland and Pearl Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.17%20AM%20%283%29-T98NkFU7LCLPhJYezrsBNg8iRqhOcn.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-16%20at%208.26.50%20PM-voBxKmK8gW1tnhrnMCB1npmcjwZinl.jpeg"
    ],
    sizes: garland_027_Sizes
  },
  {
    id: "garland-028",
    name: "LFUSWG026",
    description: "White Roses with Baby's Breath Double Garland and Pearl Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.17%20AM-9Era4vgRS39Dv75fSIbUukvIIJLvPj.jpeg"],
    sizes: garland_028_Sizes
  },

  {
    id: "garland-029",
    name: "LFUSWG027",
    description: "White and Red Roses with Baby's Breath Double Garland and Gold Bead Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.11%20AM-xjPLULyL0afSIstlK1yySiFPFc3Hz3.jpeg"],
    sizes: garland_029_Sizes
  },

  {
    id: "garland-030",
    name: "LFUSWG028",
    description: "Pink Roses with Baby's Breath Double Garland and Pink Pearl Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.13%20AM-KVrpbrRvkHVt1lVug0CS8jPVCOQP3P.jpeg"],
    sizes: garland_030_Sizes
  },
  {
    id: "garland-031",
    name: "LFUSWG029",
    description: "White Carnations with Red Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.12%20AM-DpHWd0jduD3thAxkLsIiMkJjYnyJsT.jpeg"],
    sizes: garland_031_Sizes
  },
  {
    id: "garland-032",
    name: "LFUSWG030",
    description: "Pink Lotus and Baby's Breath Garland with Pearl Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-16%20at%208.26.27%20PM-2W0lH1WSoTNOFp22DwvfLLg2w33BcM.jpeg"],
    sizes: garland_032_Sizes
  },
  {
    id: "garland-035",
    name: "LFUSWG031",
    description: "Lotus and Globe Amaranth Garland with Baby's Breath and Pearl Tassels",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-14%20at%2010.10.46%20PM%20%283%29-LWoKQJuRl0jvXpLMnZaY14lPeEAmLU.jpeg"],
    sizes: garland_035_Sizes
  },
  {
    id: "garland-036",
    name: "LFUSWG032",
    description: "Pink Roses and White Tuberose Garland with Baby's Breath",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-14%20at%208.50.22%20PM-R7M4YzoovThzAfC0ae0TekKj7oRhgD.jpeg"],
    sizes: garland_036_Sizes
  },
  {
    id: "garland-037",
    name: "LFUSWG033",
    description: "Pink Roses and Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-14%20at%208.50.23%20PM-kqX7MSyHA98izhy4gwYlNgGoHlNoZG.jpeg"],
    sizes: garland_037_Sizes
  },
  {
    id: "garland-039",
    name: "LFUSWG034",
    description: "Coral Pink Roses with Baby's Breath Double Strand Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_039-F32jd2EU2o1PvpdFuiubaOeGIqm54z.jpeg"],
    sizes: garland_039_Sizes
  },
  {
    id: "garland-040",
    name: "LFUSWG035",
    description: "White Spider Mums and Pink Carnations with Baby's Breath Garland",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_040-nkyATf8ujrOArHwIldv6cetSjCMJ2t.jpeg"],
    sizes: garland_040_Sizes
  },
  {
    id: "garland-041",
    name: "LFUSWG036",
    description: "Olive Green Beaded Garland with Pearl Spheres and Gold Bead Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_041-AYHG0Z7lkNexIYzz0sD1B0Y5rvOaSV.jpeg"],
    sizes: garland_041_Sizes
  },
  {
    id: "garland-043",
    name: "LFUSWG037",
    description: "Pink and White Lotus Garland with Baby's Breath Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_043-alICEC5MQFa1LjOcig6ExNmJ5DUiFQ.jpeg"],
    sizes: garland_043_Sizes
  },
  {
    id: "garland-048",
    name: "LFUSWG038",
    description: "Matching Pair of Pink Rose Strands with Baby's Breath and Pearl Tops",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_049-66MpMj1PTcx9gfLR0uXUJvG21DE8g1.jpeg"],
    sizes: garland_048_Sizes
  },
  {
    id: "garland-049",
    name: "LFUSWG039",
    description: "White Baby's Breath Garland with Deep Red Roses and Pearl String Top",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WeddingGarland_050-gBHO2KuPMJfO6oOqi9ryxET0UaXztu.jpeg"],
    sizes: garland_049_Sizes
  },
  {
    id: "garland-051",
    name: "LFUSWG040",
    description: "Pink lotus petal garland with white baby's breath clusters, magenta accents, pearl strands, and a layered floral tassel.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-03%20at%204.29.49%20PM-qNWqm1OWxID1kra43PZMP0voxNTGwW.jpeg"],
    sizes: garland_050_Sizes
  },
  {
    id: "garland-052",
    name: "LFUSWG041",
    description: "White baby's breath and soft pink carnation garland with a full floral center and matching pink tassel.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-03%20at%204.29.50%20PM%20%281%29-auL2uwFvinYMZHtsuhdcSoC9TNfiP1.jpeg"],
    sizes: garland_050_Sizes
  },
  {
    id: "garland-053",
    name: "LFUSWG042",
    description: "White chrysanthemum garland accented with orange-red roses, pearl strands, and coordinating rose tassels.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-03%20at%204.29.57%20PM-VxfBDTNmPY2nS1aEXiAfxKMVIScWV7.jpeg"],
    sizes: garland_050_Sizes
  },
  {
    id: "garland-054",
    name: "LFUSWG043",
    description: "Pink lotus garland with white baby's breath bands, pearl loop accents, and a soft pink floral tassel.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-03%20at%204.29.58%20PM-o05QmNDa5tWTv5C83EOhEEhOCDaE7Z.jpeg"],
    sizes: garland_050_Sizes
  },
  {
    id: "garland-055",
    name: "LFUSWG044",
    description: "White chrysanthemum and pink lotus garland with baby's breath, gold rose accents, pearl details, and layered floral tassels.",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-10-03%20at%204.29.59%20PM-GVrIop2jntN6YSJhAKMu5qQ6In2QJ8.jpeg"],
    sizes: garland_050_Sizes
  },
  {
    id: "garland-056",
    name: "LFUSWG045",
    description: "White Lily and Baby's Breath Garland with Pink Rose Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-10%20at%2012.44.18%20AM%20%284%29-5eqzxWOFqQSmLSUrhBdvbPiEGPDPGc.jpeg", "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-29%20at%209.44.37%20PM-N2IVuqPOEBZFj699KmH8cNr4Bnafm3.jpeg"],
    sizes: [{ id: "4ft", label: "4 ft", priceInCents: 12000 }, { id: "5ft", label: "5 ft", priceInCents: 13000 }]
  },
  {
    id: "garland-057",
    name: "LFUSWG046",
    description: "Tuberose and Lotus Garland with Baby's Breath and Green Rose Accents",
    images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-05-14%20at%2010.10.46%20PM-LMIhZciZxEImnT79MphA9nd2vl3tuy.jpeg"],
    sizes: [{ id: "4ft", label: "4 ft", priceInCents: 14000 }, { id: "5ft", label: "5 ft", priceInCents: 15000 }]
  },

]

// Helper function to get extras by IDs
export function getExtrasByIds(ids: string[]): GarlandExtra[] {
  return garlandExtras.filter(extra => ids.includes(extra.id))
}

// Roses & Baby's Breath garlands covered by the Wedding Garlands Promotion.
// Garlands where rose is only an "accent" are not part of the promotion.
export function isPromotionGarland(garland: Garland): boolean {
  const description = garland.description
  const hasRoses = /\broses?\b(?!\s+accents?)/i.test(description)
  const hasBabysBreath = /baby'?s breath/i.test(description)
  return hasRoses && hasBabysBreath
}

// Helper function to format price
export function formatPrice(priceInCents: number): string {
  return `$${(priceInCents / 100).toFixed(2)}`
}
