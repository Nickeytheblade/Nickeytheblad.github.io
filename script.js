const prefixes = [
    "Galactic",
    "Purple",
    "Atomic",
    "Golden",
    "Electric",
    "Mystic",
    "Cosmic",
    "Emerald",
    "Neon",
    "Cherry",
    "Frosted",
    "Velvet",
    "Lunar",
    "Dragon",
    "Phantom",
    "Turbo",
    "Solar",
    "Cloud",
    "Crystal",
    "Mango"
];

const middles = [
    "Dream",
    "Haze",
    "Cookies",
    "Fuel",
    "Berry",
    "Punch",
    "Skunk",
    "Thunder",
    "Gelato",
    "Mist",
    "Fire",
    "Banana",
    "Bliss",
    "Funk",
    "Storm",
    "Frost",
    "Nova",
    "Diesel",
    "Cake",
    "Wave"
];

const suffixes = [
    "Kush",
    "OG",
    "Reserve",
    "Express",
    "Deluxe",
    "X",
    "Prime",
    "Supreme",
    "Ultra",
    "420",
    "Max",
    "Gold",
    "Select",
    "Roots",
    "Collective"
];

const types = [
    "Indica",
    "Sativa",
    "Hybrid"
];

const flavors = [
    "Citrus",
    "Pine",
    "Earthy",
    "Sweet",
    "Berry",
    "Creamy",
    "Gassy",
    "Tropical",
    "Mint",
    "Spicy"
];

const rarity = [
    "Common",
    "Limited",
    "Rare",
    "Legendary"
];

const strainName = document.getElementById("strainName");
const strainInfo = document.getElementById("strainInfo");
const generateBtn = document.getElementById("generateBtn");

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}
window.addEventListener("load", generateStrain);
