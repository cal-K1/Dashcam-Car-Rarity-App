// Rarity colors configuration for card styling
export const RARITY_COLORS: Record<string, { gradient: string; color: string; glow: string }> = {
  Common: {
    gradient: "from-gray-400 to-gray-600",
    color: "#9ca3af",
    glow: "shadow-gray-500/50"
  },
  Uncommon: {
    gradient: "from-green-400 to-emerald-600",
    color: "#4ade80",
    glow: "shadow-green-500/50"
  },
  Rare: {
    gradient: "from-blue-400 to-indigo-600",
    color: "#60a5fa",
    glow: "shadow-blue-500/50"
  },
  Epic: {
    gradient: "from-purple-400 to-violet-600",
    color: "#a78bfa",
    glow: "shadow-purple-500/50"
  },
  Legendary: {
    gradient: "from-yellow-400 to-amber-600",
    color: "#fbbf24",
    glow: "shadow-yellow-500/50"
  }
};
