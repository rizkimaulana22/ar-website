export interface ARModelConfig {
  id: string
  name: string
  category: "ipa" | "ips"
  scale: number
  color?: string
  description: string
}

export const AR_MODELS: Record<string, ARModelConfig> = {
  // IPA Models
  atom: {
    id: "atom",
    name: "Struktur Atom",
    category: "ipa",
    scale: 1,
    color: "#3B82F6",
    description: "Visualisasi struktur atom dengan proton, neutron, dan elektron",
  },
  cell: {
    id: "cell",
    name: "Sel Biologi",
    category: "ipa",
    scale: 1.2,
    color: "#10B981",
    description: "Struktur sel dengan organelnya",
  },
  dna: {
    id: "dna",
    name: "DNA",
    category: "ipa",
    scale: 1.5,
    color: "#8B5CF6",
    description: "Struktur heliks DNA",
  },
  brain: {
    id: "brain",
    name: "Otak Manusia",
    category: "ipa",
    scale: 1.3,
    color: "#EC4899",
    description: "Anatomi otak dengan bagian-bagian utama",
  },
  heart: {
    id: "heart",
    name: "Jantung",
    category: "ipa",
    scale: 1.1,
    color: "#EF4444",
    description: "Struktur jantung dan aliran darah",
  },
  skeleton: {
    id: "skeleton",
    name: "Kerangka Manusia",
    category: "ipa",
    scale: 1.4,
    color: "#F59E0B",
    description: "Sistem rangka manusia",
  },

  // IPS Models
  borobudur: {
    id: "borobudur",
    name: "Candi Borobudur",
    category: "ips",
    scale: 1.2,
    color: "#92400E",
    description: "Candi Borobudur - Warisan Dunia UNESCO",
  },
  monas: {
    id: "monas",
    name: "Monumen Nasional",
    category: "ips",
    scale: 1.3,
    color: "#DC2626",
    description: "Monumen Nasional Indonesia",
  },
  tajmahal: {
    id: "tajmahal",
    name: "Taj Mahal",
    category: "ips",
    scale: 1.2,
    color: "#F3F4F6",
    description: "Taj Mahal - Monumen Cinta di India",
  },
  pyramid: {
    id: "pyramid",
    name: "Piramida Giza",
    category: "ips",
    scale: 1.1,
    color: "#D4A574",
    description: "Piramida Giza - Keajaiban Dunia Kuno",
  },
}

// Get model config by ID
export function getModelConfig(id: string): ARModelConfig | undefined {
  return AR_MODELS[id]
}

// Get all models by category
export function getModelsByCategory(category: "ipa" | "ips"): ARModelConfig[] {
  return Object.values(AR_MODELS).filter((model) => model.category === category)
}
