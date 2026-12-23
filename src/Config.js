// Centralized game configuration and constant definitions

export const RESOURCES = {
    iron:   { name: 'Iron',    type: 'iron',   color: 0xBDC3C7, hex: '#ff3333', prob: 0.35, baseRate: 1.6, exchangeRate: 0.025 },
    copper: { name: 'Copper',  type: 'copper', color: 0xE67E22, hex: '#3498db', prob: 0.35, baseRate: 1.6, exchangeRate: 0.025 },
    coal:   { name: 'Coal',    type: 'coal',   color: 0x34495E, hex: '#333333', prob: 0.25, baseRate: 2.5, exchangeRate: 0.05  },
    gold:   { name: 'Gold',    type: 'gold',   color: 0xFFD700, hex: '#f1c40f', prob: 0.05, baseRate: 1.0, exchangeRate: 0.10  },
    water:  { name: 'Water',   type: 'water',  color: 0x1FB0E8, hex: '#2ecc71', prob: 0,    baseRate: 6.0, exchangeRate: 0.02  },
    poop:   { name: 'Biomass', type: 'poop',   color: 0x9E6036, hex: '#8B4513', prob: 0.01, baseRate: 1.5, exchangeRate: 0.10  }
};

export const CRAFTED_ITEMS = {
    // Early Game
    ironIngot: {
        name: 'Iron Ingot', machine: 'smelter',
        inputs: { iron: 1 }, outputs: { ironIngot: 1 },
        time: 0.65, exchangeRate: 0.04, techReq: null
    },
    copperIngot: {
        name: 'Copper Ingot', machine: 'smelter',
        inputs: { copper: 1 }, outputs: { copperIngot: 1 },
        time: 0.65, exchangeRate: 0.04, techReq: null
    },
    ironPlate: {
        name: 'Iron Plate', machine: 'constructor',
        inputs: { ironIngot: 2 }, outputs: { ironPlate: 1 },
        time: 1.2, exchangeRate: 0.125, techReq: null
    },
    ironRod: {
        name: 'Iron Rod', machine: 'constructor',
        inputs: { ironIngot: 1 }, outputs: { ironRod: 1 },
        time: 0.9, exchangeRate: 0.08, techReq: null
    },
    copperWire: {
        name: 'Copper Wire', machine: 'constructor',
        inputs: { copperIngot: 1 }, outputs: { copperWire: 2 },
        time: 0.7, exchangeRate: 0.04, techReq: null
    },
    frame: {
        name: 'Frame', machine: 'constructor',
        inputs: { ironRod: 3 }, outputs: { frame: 1 },
        time: 2.0, exchangeRate: 0.5, techReq: null
    },
    panel: {
        name: 'Panel', machine: 'bigConstructor',
        inputs: { frame: 1, ironPlate: 2 }, outputs: { panel: 1 },
        time: 3.0, exchangeRate: 2.0, techReq: null
    },

    // Mid-Game
    goldIngot: {
        name: 'Gold Ingot', machine: 'smelter',
        inputs: { gold: 1, coal: 1 }, outputs: { goldIngot: 1 },
        time: 1.4, exchangeRate: 0.35, techReq: 'coal_metallurgy'
    },
    gears: {
        name: 'Steel Gear', machine: 'constructor',
        inputs: { ironIngot: 1, coal: 1 }, outputs: { gears: 1 },
        time: 1.3, exchangeRate: 0.25, techReq: 'coal_metallurgy'
    },
    biofuel: {
        name: 'Bio-Coolant', machine: 'constructor',
        inputs: { water: 2, poop: 1 }, outputs: { biofuel: 1 },
        time: 1.6, exchangeRate: 0.5, techReq: 'microelectronics'
    },
    circuitBoard: {
        name: 'Circuit Board', machine: 'bigConstructor',
        inputs: { goldIngot: 1, copperWire: 2 }, outputs: { circuitBoard: 1 },
        time: 2.4, exchangeRate: 1.25, techReq: 'microelectronics'
    },

    // Endgame
    chassis: {
        name: 'Heavy Chassis', machine: 'bigConstructor',
        inputs: { panel: 1, gears: 2 }, outputs: { chassis: 1 },
        time: 3.2, exchangeRate: 4.0, techReq: 'heavy_robotics'
    },
    computer: {
        name: 'Supercomputer', machine: 'bigConstructor',
        inputs: { chassis: 1, circuitBoard: 2, biofuel: 1 }, outputs: { computer: 1 },
        time: 4.5, exchangeRate: 12.0, techReq: 'heavy_robotics'
    },
    quantumCore: {
        name: 'Quantum Core', machine: 'bigConstructor',
        inputs: { computer: 1, goldIngot: 2, poop: 2 }, outputs: { quantumCore: 1 },
        time: 6.5, exchangeRate: 35.0, techReq: 'quantum_fabrication'
    }
};

export const ALL_ITEM_KEYS = [
    'phones', 'iron', 'copper', 'coal', 'gold', 'water', 'poop',
    'ironIngot', 'copperIngot', 'ironPlate', 'ironRod', 'copperWire', 'frame', 'panel',
    'goldIngot', 'gears', 'biofuel', 'circuitBoard', 'chassis', 'computer', 'quantumCore'
];

export const ITEM_METADATA = [
    { key: 'iron',         name: 'Iron',          category: 'Raw Ore',        color: '#BDC3C7', aliases: ['ore', 'metal'] },
    { key: 'copper',       name: 'Copper',        category: 'Raw Ore',        color: '#E67E22', aliases: ['ore', 'metal'] },
    { key: 'coal',         name: 'Coal',          category: 'Raw Resource',   color: '#34495E', aliases: ['fuel', 'carbon'] },
    { key: 'gold',         name: 'Gold',          category: 'Precious Ore',   color: '#F4D03F', aliases: ['ore', 'precious', 'metal'] },
    { key: 'water',        name: 'Water',         category: 'Fluid',          color: '#1FB0E8', aliases: ['liquid', 'h2o'] },
    { key: 'poop',         name: 'Biomass (Poop)', category: 'Organic',       color: '#6E2C00', aliases: ['poop', 'biomass', 'waste', 'fertilizer'] },
    { key: 'ironIngot',    name: 'Iron Ingot',    category: 'Smelted Ingot',  color: '#ff6666', aliases: ['metal', 'bar', 'refined', 'ingot'] },
    { key: 'copperIngot',  name: 'Copper Ingot',  category: 'Smelted Ingot',  color: '#74b9ff', aliases: ['metal', 'bar', 'refined', 'ingot'] },
    { key: 'ironPlate',    name: 'Iron Plate',    category: 'Crafted Part',   color: '#bdc3c7', aliases: ['sheet', 'plate'] },
    { key: 'ironRod',      name: 'Iron Rod',      category: 'Crafted Part',   color: '#95a5a6', aliases: ['bar', 'rod'] },
    { key: 'copperWire',   name: 'Copper Wire',   category: 'Crafted Part',   color: '#e67e22', aliases: ['wire', 'cable', 'electrical'] },
    { key: 'frame',        name: 'Frame',         category: 'Structural',     color: '#34495e', aliases: ['chassis', 'cube', 'structure'] },
    { key: 'panel',        name: 'Panel',         category: 'Advanced Part',  color: '#9b59b6', aliases: ['sheet', 'board', 'plate'] },
    { key: 'goldIngot',    name: 'Gold Ingot',    category: 'Smelted Ingot',  color: '#f1c40f', aliases: ['gold', 'bar', 'bullion', 'ingot'] },
    { key: 'gears',        name: 'Steel Gear',    category: 'Mid-Game Part',  color: '#7f8c8d', aliases: ['gear', 'cog', 'steel', 'mechanical'] },
    { key: 'biofuel',      name: 'Bio-Coolant',   category: 'Mid-Game Fluid', color: '#00d2d3', aliases: ['coolant', 'bio', 'water', 'fuel'] },
    { key: 'circuitBoard', name: 'Circuit Board', category: 'Electronics',    color: '#2ecc71', aliases: ['pcb', 'chip', 'circuit', 'board'] },
    { key: 'chassis',      name: 'Heavy Chassis', category: 'Endgame Part',   color: '#e84393', aliases: ['armor', 'hull', 'chassis'] },
    { key: 'computer',     name: 'Supercomputer', category: 'Endgame Tech',   color: '#00a8ff', aliases: ['pc', 'server', 'ai', 'computer'] },
    { key: 'quantumCore',  name: 'Quantum Core',  category: 'Apex Artifact',  color: '#a29bfe', aliases: ['quantum', 'core', 'singularity', 'orb'] }
];

export const BUILDING_DEFINITIONS = [
    { id: 'miner',          name: 'Miner',           cost: 10,  unlocked: true,  size: '1×1', desc: 'Extracts resources from a node' },
    { id: 'smelter',        name: 'Smelter',         cost: 30,  unlocked: true,  size: '2×1', desc: 'Forges raw ore into refined ingots' },
    { id: 'constructor',    name: 'Constructor',     cost: 85,  unlocked: false, size: '2×1', desc: 'Shapes and assembles parts' },
    { id: 'bigConstructor', name: 'Big Constructor', cost: 250, unlocked: false, size: '2×2', desc: 'Heavy-duty multi-input fabricator' },
    { id: 'school',         name: 'Leigh High',      cost: 100, unlocked: true,  size: '1×1', desc: 'Where materials burn & phones get confiscated' },
    { id: 'storage',        name: 'Storage Box',     cost: 15,  unlocked: true,  size: '1×2', desc: 'Stores up to 2,048+ items of assigned materials' }
];

export const QUEST_DEFINITIONS = [
    { id: 1, title: 'Unlock Constructor',     reqs: { ironIngot: 45, copperIngot: 45 }, unlockBuilding: 'constructor',    rewardPhones: 75 },
    { id: 2, title: 'Unlock Big Constructor', reqs: { ironPlate: 20, ironRod: 20 },     unlockBuilding: 'bigConstructor', rewardPhones: 150 },
    { id: 3, title: 'Deliver Panels',         reqs: { panel: 12 },                      unlockBuilding: null,             rewardPhones: 300 },
    { id: 4, title: 'Precision Electronics',  reqs: { gears: 20, circuitBoard: 12 },    unlockBuilding: null,             rewardPhones: 600 },
    { id: 5, title: 'Mainframe Assembly',     reqs: { chassis: 10, computer: 6 },       unlockBuilding: null,             rewardPhones: 1250 },
    { id: 6, title: 'Quantum Dominance',      reqs: { quantumCore: 3, computer: 8 },    unlockBuilding: null,             rewardPhones: 2500 }
];

export const TECH_TREE = [
    {
        id: 'overclocked_drills',
        name: 'Overclocked Drills',
        costPhones: 40,
        prereqs: [],
        desc: '+50% Miner extraction speed & +35% Smelter/Constructor speed.'
    },
    {
        id: 'turbo_rotors',
        name: 'Turbo Drones',
        costPhones: 70,
        prereqs: ['overclocked_drills'],
        desc: '+60% Drone speed, 2× Leigh High burn speed & 4,096 Storage cap.'
    },
    {
        id: 'coal_metallurgy',
        name: 'Coal & Gold Refining',
        costPhones: 140,
        prereqs: ['turbo_rotors'],
        desc: 'Unlocks Gold Ingot (Smelter) and Steel Gear (Constructor).'
    },
    {
        id: 'microelectronics',
        name: 'Microelectronics',
        costPhones: 280,
        prereqs: ['coal_metallurgy'],
        desc: 'Unlocks Circuit Board, Bio-Coolant & auto-collects Leigh High phones.'
    },
    {
        id: 'heavy_robotics',
        name: 'Heavy Computing',
        costPhones: 550,
        prereqs: ['microelectronics'],
        desc: 'Unlocks Heavy Chassis & Supercomputer. +50% all machine speed.'
    },
    {
        id: 'quantum_fabrication',
        name: 'Quantum Core',
        costPhones: 1000,
        prereqs: ['heavy_robotics'],
        desc: 'Unlocks Quantum Core (35 Phones each) and enables Rebirth.'
    }
];

export function getItemDisplayName(key) {
    if (RESOURCES[key]) return RESOURCES[key].name;
    if (CRAFTED_ITEMS[key]) return CRAFTED_ITEMS[key].name;
    if (key === 'phones' || key === 'confiscatedPhones') return 'Confiscated Phones';
    let name = key.replace(/([A-Z])/g, ' $1');
    return name.charAt(0).toUpperCase() + name.slice(1);
}

export function getItemColorHex(key) {
    const meta = ITEM_METADATA.find(m => m.key === key);
    if (meta) return meta.color;
    if (RESOURCES[key]) return RESOURCES[key].hex;
    return '#ffffff';
}
