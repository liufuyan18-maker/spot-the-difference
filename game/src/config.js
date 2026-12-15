// Level definitions: palette, time limit and the differences hidden in the right-hand picture.
// Each difference names a scene element toggle (see scene.js), its centre in the 560x420
// picture and the click radius that counts as finding it.
export const PANEL_W = 560;
export const PANEL_H = 420;

export const LEVELS = [
  {
    name: "Level 1 · Harbor Dawn",
    seconds: 120,
    hints: 3,
    palette: {
      skyTop: "#7ec3e8", skyBottom: "#dff2f7", sun: "#ffdf6b", sunGlow: "rgba(255,223,107,.45)",
      hills: "#7fae8e", seaTop: "#3e8fb5", seaBottom: "#2a6b8f", sand: "#ecd9a8",
      roofs: ["#c65a3a", "#a84a63", "#c65a3a", "#7a6fb0"], walls: ["#fdf3d8", "#fbe3c2", "#e8f2e4", "#fdeeda"],
      tree: "#4e9464", trunk: "#7a5230", boatHull: "#8a5a34", sail: "#ffffff", sailAlt: "#e0533a",
      flag: "#e0533a", flagAlt: "#2a9d8f", dusk: false,
    },
    differences: [
      { id: "sail",   x: 148, y: 288, r: 34, label: "the big boat's sail changed colour" },
      { id: "bird",   x: 432, y: 66,  r: 26, label: "a bird vanished from the sky" },
      { id: "window", x: 369, y: 208, r: 24, label: "a cottage window lit up" },
      { id: "flag",   x: 517, y: 82, r: 24, label: "the lighthouse flag changed colour" },
      { id: "apples", x: 66,  y: 228, r: 30, label: "apples appeared on the tree" },
    ],
  },
  {
    name: "Level 2 · Garden Market",
    seconds: 150,
    hints: 3,
    palette: {
      skyTop: "#8fd0c2", skyBottom: "#f2f7d9", sun: "#ffe89a", sunGlow: "rgba(255,232,154,.45)",
      hills: "#5f9e6e", seaTop: "#35a58c", seaBottom: "#22705f", sand: "#f0dfae",
      roofs: ["#b3541e", "#c65a3a", "#8a6d3b", "#a84a63"], walls: ["#fff6da", "#fdeeda", "#fdf3d8", "#e8f2e4"],
      tree: "#3e8455", trunk: "#6e4a2a", boatHull: "#7a4a2a", sail: "#fdf6e3", sailAlt: "#f2994a",
      flag: "#f2994a", flagAlt: "#7a6fb0", dusk: false,
    },
    differences: [
      { id: "awning", x: 238, y: 262, r: 30, label: "the market awning changed colour" },
      { id: "crate",  x: 483, y: 347, r: 26, label: "a crate disappeared from the dock" },
      { id: "smoke",  x: 118, y: 150, r: 26, label: "chimney smoke stopped" },
      { id: "cloud",  x: 300, y: 58,  r: 34, label: "a cloud drifted away" },
      { id: "buoy",   x: 392, y: 330, r: 24, label: "the buoy changed colour" },
      { id: "door",   x: 249, y: 249, r: 22, label: "a cottage door changed colour" },
      { id: "gull",   x: 96,  y: 92,  r: 24, label: "a gull vanished" },
    ],
  },
  {
    name: "Level 3 · Lantern Dusk",
    seconds: 180,
    hints: 2,
    palette: {
      skyTop: "#2e3a67", skyBottom: "#e8836b", sun: "#ffb37a", sunGlow: "rgba(255,179,122,.5)",
      hills: "#44557a", seaTop: "#2c4a72", seaBottom: "#1c3350", sand: "#c9a87a",
      roofs: ["#7a3a4a", "#5d4a7a", "#7a3a4a", "#44557a"], walls: ["#e8d8c0", "#dcc8b4", "#e2d4ba", "#d8c4ae"],
      tree: "#2e5a44", trunk: "#4a3421", boatHull: "#5d3d22", sail: "#e8ddc8", sailAlt: "#ffd98a",
      flag: "#ffd98a", flagAlt: "#e0533a", dusk: true,
    },
    differences: [
      { id: "lantern", x: 200, y: 240, r: 22, label: "a harbour lantern went out" },
      { id: "star",    x: 470, y: 52,  r: 22, label: "a star appeared" },
      { id: "sail",    x: 148, y: 288, r: 30, label: "the big boat's sail changed colour" },
      { id: "window",  x: 369, y: 208, r: 22, label: "a cottage window went dark" },
      { id: "apples",  x: 66,  y: 228, r: 28, label: "apples appeared on the tree" },
      { id: "flag",    x: 517, y: 82, r: 22, label: "the lighthouse flag changed colour" },
      { id: "buoy",    x: 392, y: 330, r: 22, label: "the buoy changed colour" },
      { id: "crate",   x: 452, y: 348, r: 24, label: "a crate disappeared from the dock" },
      { id: "bird",    x: 432, y: 66,  r: 24, label: "a bird vanished from the sky" },
    ],
  },
];
