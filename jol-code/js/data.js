// Destination data. Same content as the "Destination" variable collection in Figma
// (one Figma mode = one object here). The "art" colors match the art/* variables.
const DESTINATIONS = [
  {
    id: "charyn", name: "Charyn Canyon", region: "Almaty Region, Kazakhstan", type: "Desert",
    travelTime: "3 h by car · 200 km", season: "Apr – Jun, Sep – Oct", days: 2,
    description: "A 154 km canyon with red rock walls up to 300 m high. Walk the Valley of Castles and spend the night by the Charyn River.",
    activities: ["Hike the Valley of Castles", "Picnic by the Charyn River", "Sunset at the canyon viewpoint"],
    plan: ["Drive from Almaty, hike the Valley of Castles", "Sunrise viewpoint, river walk, drive back", "Black Canyon and the ancient Ash Grove"],
    art: { sky: "#e8d9be", back: "#c97954", front: "#214d3b", ground: "#e8d9be", sun: "#c97954" }
  },
  {
    id: "kolsai", name: "Kolsai Lakes", region: "Almaty Region, Kazakhstan", type: "Lake",
    travelTime: "4.5 h by car · 300 km", season: "Jun – Sep", days: 2,
    description: "Three mountain lakes in a spruce forest of the Northern Tien Shan. The first lake is easy to reach, and a forest trail leads to the second.",
    activities: ["Walk around the first lake", "Hike to the second lake", "Boat ride at sunset"],
    plan: ["Drive from Almaty, walk around the first lake", "Hike to the second lake (8 km)", "Day trip to Kaindy Lake"],
    art: { sky: "#e8efe2", back: "#6f9277", front: "#315b48", ground: "#c9dedc", sun: "#e8d9be" }
  },
  {
    id: "big-almaty", name: "Big Almaty Lake", region: "Ile-Alatau, Kazakhstan", type: "Lake",
    travelTime: "1 h by car · 30 km", season: "Jun – Oct", days: 1,
    description: "A turquoise lake at 2,500 m in Ile-Alatau National Park, very close to the city. A perfect one-day escape.",
    activities: ["Viewpoint above the lake", "Short mountain hike", "Sunrise photos"],
    plan: ["Morning drive, lake viewpoint, picnic", "Hike towards the observatory", "Slow morning in Almarasan gorge"],
    art: { sky: "#c9dedc", back: "#315b48", front: "#6f9c9a", ground: "#6f9c9a", sun: "#e8d9be" }
  },
  {
    id: "altyn-emel", name: "Altyn-Emel", region: "Almaty Region, Kazakhstan", type: "Desert",
    travelTime: "4 h by car · 250 km", season: "Apr – May, Sep", days: 3,
    description: "A national park with the Singing Dune, the striped Aktau hills and wild herds of kulans.",
    activities: ["Climb the Singing Dune", "Walk the Aktau hills", "Spot wild kulans"],
    plan: ["Drive from Almaty, Singing Dune at sunset", "Aktau striped hills", "Katutau volcanic hills, drive back"],
    art: { sky: "#e8d9be", back: "#e8d9be", front: "#c97954", ground: "#e8d9be", sun: "#c97954" }
  },
  {
    id: "turgen", name: "Turgen Gorge", region: "Almaty Region, Kazakhstan", type: "Forest",
    travelTime: "1.5 h by car · 70 km", season: "May – Oct", days: 2,
    description: "A green gorge with waterfalls, spruce forest and horse rides, just outside Almaty.",
    activities: ["Bear Waterfall trail", "Horse riding in the valley", "Fresh trout for lunch"],
    plan: ["Drive, Bear Waterfall trail", "Horse ride to the upper valley", "Assy plateau viewpoint"],
    art: { sky: "#e8efe2", back: "#6f9277", front: "#214d3b", ground: "#e8efe2", sun: "#e8d9be" }
  },
  {
    id: "shymbulak", name: "Shymbulak", region: "Ile-Alatau, Kazakhstan", type: "Forest",
    travelTime: "40 min by car · 25 km", season: "Dec – Mar, Jun – Sep", days: 1,
    description: "The mountain resort above Medeu. Take the cable car up to 3,200 m for wide views over the Tien Shan.",
    activities: ["Cable car to Talgar Pass", "Skating at Medeu", "Lunch at a mountain cafe"],
    plan: ["Cable car, viewpoints, mountain cafe", "Medeu skating rink and Kok-Zhailau trail", "Easy hike to the Butakovka waterfall"],
    art: { sky: "#c9dedc", back: "#6f9277", front: "#173a2b", ground: "#ffffff", sun: "#e8d9be" }
  }
];

// Weekend dates offered in the planner (the start is always a Saturday).
const WEEKENDS = ["Sat 12 Dec", "Sat 19 Dec", "Sat 26 Dec"];
