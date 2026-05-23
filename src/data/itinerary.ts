import { DayPlan, Stopover, PackingItem, BudgetItem } from '../types';

export const INITIAL_PACKING_LIST: PackingItem[] = [
  { id: 'p1', item: 'Double canopy wind-proof umbrella', category: 'Monsoon Gear', packed: false },
  { id: 'p2', item: 'Heavy-duty raincoat / poncho', category: 'Monsoon Gear', packed: false },
  { id: 'p3', item: 'Anti-leech socks & salt spray (for Western Ghats)', category: 'First Aid', packed: false },
  { id: 'p4', item: 'Waterproof trekking boots / sandals with good grip', category: 'Clothing', packed: false },
  { id: 'p5', item: 'Traditional clothes (for Guruvayur & Dharmasthala temples)', category: 'Clothing', packed: false },
  { id: 'p6', item: 'Dry bags for mobile & cameras', category: 'Electronics', packed: false },
  { id: 'p7', item: 'High-power car phone charger & power bank', category: 'Electronics', packed: false },
  { id: 'p8', item: 'Original RC, Insurance, Pollution Certificate & driving license', category: 'Documents', packed: true },
  { id: 'p9', item: 'Motion sickness pills (Ghat roads have massive curves!)', category: 'First Aid', packed: false },
];

export const INITIAL_DAY_PLANS: DayPlan[] = [
  {
    dayNumber: 1,
    title: "Hyderabad, Coffee Hills & Scenic Stretches",
    routeSummary: "Hyderabad ➔ Chikkamagaluru ➔ Netravati View Point ➔ Dharmasthala ➔ Coorg",
    generalPrecautions: [
      "Extremely long driving distance (890+ km total potential). Strongly recommend driving in shifts.",
      "The July monsoon makes Western Ghat roads highly slippery. Keep speeds below 40 km/h on wet hairpins.",
      "Netravati hikes are prone to monsoon leeches in July; carry salt, tobacco, or dettol spray."
    ],
    bannerImage: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_h_c",
        name: "Hyderabad to Chikkamagaluru",
        distance: "656 Km",
        duration: "12 hours",
        expectedPrice: 5500, // fuel & tolls
        description: "Launch the mega road trip early from Hyderabad, traversing standard highways southward into the green coffee paradise of Karnataka.",
        image: "https://images.unsplash.com/photo-1588668214407-6eb952709904?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Departure by 4:00 AM is essential to beat Hyderabad inner-ring highway congestion.",
          "Check tire pressure and wheel alignment beforehand since speed limits on NH44 are up to 100km/h."
        ],
        coordinates: { x: 35, y: 12 },
        tags: ["Highway", "Scenic Drive"]
      },
      {
        id: "s_c_n",
        name: "Chikkamagaluru to Netravati View Point",
        distance: "92 Km",
        duration: "2 hours",
        expectedPrice: 150,
        description: "Climb up into Kudremukh mountain ridges. This view point offers majestic green peaks cascading under heavy monsoon rainclouds.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600", // placeholder
        precautions: [
          "July is high monsoon. Rocks are incredibly slippery; stay behind containment chains.",
          "Leech warning: Wear high-cut shoes and wrap ankles with salt bags."
        ],
        coordinates: { x: 24, y: 28 },
        tags: ["Trekking", "Visual Peak", "Adventure"],
        bookingNeeded: true,
        bookingReason: "Forest Department trek permits are strictly capped at 200 tourists per day. Essential to pre-book online 7-14 days in advance to enter.",
        bookingFeeType: "Per Person",
        bookingFeePerMember: 150,
        bookingWindow: "7 to 14 days early"
      },
      {
        id: "s_n_d",
        name: "Netravati to Dharmasthala Temple",
        distance: "29 Km",
        duration: "45 mins",
        expectedPrice: 100,
        description: "Wind down into Netravati riverbed to pay respects at the historic 800-year-old Dharmasthala Manjunatha Temple.",
        image: "https://images.unsplash.com/photo-1626014303757-6fc64777227c?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Strict dress code: Dhotis for men (no trousers/jeans if entering temple core); Sarees for women.",
          "Photography is stringently prohibited inside the inner sanctum."
        ],
        coordinates: { x: 22, y: 39 },
        tags: ["Spiritual", "Heritage"],
        bookingNeeded: true,
        bookingReason: "Pre-book E-Darshan tickets online to bypass massive general lines, which can exceed 3-4 hours with a large group of 11 members.",
        bookingFeeType: "Per Person",
        bookingFeePerMember: 100,
        bookingWindow: "3 to 15 days early"
      },
      {
        id: "s_d_co",
        name: "Dharmasthala to Coorg (Madikeri Hub)",
        distance: "113 Km",
        duration: "3hr 30mins",
        expectedPrice: 1200,
        description: "Winding down into the visual tea-and-coffee forests of Coorg, framed by misty valleys.",
        image: "https://images.unsplash.com/photo-1549497538-30122aa1054d?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Driving in Ghat sections post-sunset is hazardous due to dense fog. Maintain active fog lamps.",
          "Check brakes frequently. Persistent downward slopes put high heat strain on brakes."
        ],
        coordinates: { x: 23, y: 50 },
        tags: ["Mountain Road", "Tea Forests"]
      }
    ]
  },
  {
    dayNumber: 2,
    title: "Chasing Tea Gardens, Waterfalls & State Borders",
    routeSummary: "Coorg ➔ Madikeri ➔ Kushalnagar ➔ Wayanad ➔ Ooty",
    generalPrecautions: [
      "You are crossing three state boundaries today (Karnataka, Kerala, Tamil Nadu). Keep all car documents handy.",
      "The forest corridor checks close strictly. You must pass Mudumalai forest checkpost before 9:00 PM."
    ],
    bannerImage: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_co_m",
        name: "Coorg to Madikeri Sightseeing",
        distance: "43 Km",
        duration: "1hr 30mins",
        expectedPrice: 200,
        description: "Visit Raja's Seat and Madikeri Fort, local heritage centers of Coorg offering vast misty mountain valley horizons.",
        image: "https://images.unsplash.com/photo-1625345719888-29cca481f342?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Raja's Seat is extremely misty in July. Bring high-grade rain jackets; umbrellas might fold in high valley winds."
        ],
        coordinates: { x: 21, y: 55 },
        tags: ["Heritage", "Panoramic"]
      },
      {
        id: "s_m_ku",
        name: "Madikeri to Kushalnagar (Golden Temple)",
        distance: "30 Km",
        duration: "50 mins",
        expectedPrice: 100,
        description: "Arrive at Bylakuppe Tibetan settlement to marvel at the glistening towering gold statues of Buddha at the Golden Temple.",
        image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Silence must be maintained in the main meditation halls.",
          "Keep footwear strictly at the gate racks."
        ],
        coordinates: { x: 30, y: 58 },
        tags: ["Tibetan Budhist", "Heritage"]
      },
      {
        id: "s_ku_wa",
        name: "Kushalnagar to Wayanad Forests",
        distance: "120 Km",
        duration: "3hr 10mins",
        expectedPrice: 1500, // border toll inclusion
        description: "Traverse bamboo forests into Wayanad district of Kerala, enjoying roadside streams and cascading mist.",
        image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30e5a?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Interstate Green Cess / Tax must be paid on the Kerala border for non-KL vehicles (~Rs. 150-300).",
          "Never park or throw food waste in bamboo wild zones to keep wildlife safe."
        ],
        coordinates: { x: 32, y: 69 },
        tags: ["Deep Forest", "Lakes"]
      },
      {
        id: "s_wa_oo",
        name: "Wayanad to Ooty Ghats",
        distance: "120 Km",
        duration: "3hr 50mins",
        expectedPrice: 1100,
        description: "Scale uphill crossing national parks into Ooty (Tamil Nadu), encountering tea slopes and historic narrow-gauge railroad scenery.",
        image: "https://images.unsplash.com/photo-1563911302283-d2bc1d98c770?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Includes 36 massive hairpin turns. Use low gears (2nd & 1st) for engine braking and do not ride the clutch.",
          "Do NOT stop or step outside on the Mudumalai highway because of wild elephants."
        ],
        coordinates: { x: 44, y: 73 },
        tags: ["36 Hairpins", "Tea Hills"]
      }
    ]
  },
  {
    dayNumber: 3,
    title: "The Ultimate Western Ghat Traverse",
    routeSummary: "Ooty ➔ Kodaikanal (Long Hill Cruise)",
    generalPrecautions: [
      "Long 7-hour mountain drive. Start by 9:00 AM to enjoy daylight. Heavy forest stretches on this single path.",
      "July brings sudden rockfall warning levels between Palani and Kodaikanal. Stay alert to state warning signs."
    ],
    bannerImage: "https://images.unsplash.com/photo-1598324423375-3b95764d2acc?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_oo_ko",
        name: "Ooty to Kodaikanal Cruise",
        distance: "253 Km",
        duration: "7 hours",
        expectedPrice: 2200,
        description: "Connecting the 'Queen of Hill Stations' to the 'Princess of Hills' (Kodaikanal) via scenic curves and steep climbs.",
        image: "https://images.unsplash.com/photo-1598324423375-3b95764d2acc?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Bring warm clothing. Kodaikanal in July is cold, rainy, and windy (averaging 14°C to 18°C).",
          "There are sparse gas pumps once you begin the ascent from Palani. Refuel completely before entering the hills."
        ],
        coordinates: { x: 55, y: 79 },
        tags: ["Epic Highway", "Monsoon Canopy"]
      }
    ]
  },
  {
    dayNumber: 4,
    title: "Off-Road Sunrise, Tea Lakes & Mighty Falls",
    routeSummary: "Kodaikanal ➔ Kolukkumalai ➔ Munnar ➔ Rock View ➔ Athirappilly",
    generalPrecautions: [
      "Maximum driving on steep curves today (~12 hours). Heavy focus on brake preservation.",
      "Kolukkumalai off-road is physically demanding. Have energy bars and dry fruits accessible in the car.",
      "Do not approach the edge of rivers at Athirappilly; water currents double instantly during rains."
    ],
    bannerImage: "https://images.unsplash.com/photo-1616388402289-d640ff71b402?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_ko_kol",
        name: "Kodaikanal to Kolukkumalai Top View Point",
        distance: "145 Km",
        duration: "4hr 30mins",
        expectedPrice: 2500, // including local jeep charges
        description: "Reach the world's highest tea plantation for a spectacular sunrise looking down onto floating sea clouds.",
        image: "https://images.unsplash.com/photo-1597081702745-f09b30c4f826?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Private vehicles are forbidden on the trail. You must hire a local 4WD vehicle at Suryanelli.",
          "Extremely bumpy off-road section. Persons with back aches should consider waiting at base camp."
        ],
        coordinates: { x: 62, y: 83 },
        tags: ["World's Highest", "Off-Road Safari"],
        bookingNeeded: true,
        bookingReason: "Private cars are barred. Local 4WD Jeeps from Suryanelli must be hired. Standard jeeps fit max 6 persons, so for 11 members you MUST hire 2 Jeeps (₹2,500 each).",
        bookingFeeType: "Fixed/Vehicle",
        bookingFeePerMember: 2500,
        bookingWindow: "Book 1-2 days early or split at Suryanelli"
      },
      {
        id: "s_kol_mu",
        name: "Kolukkumalai to Munnar Town",
        distance: "32 Km",
        duration: "1hr 40mins",
        expectedPrice: 400,
        description: "Wind down into beautiful Munnar Valley, famous for wide emerald sprawling mountains and wild blossoms.",
        image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Dense mountain curves. Oncoming state transport buses run fast; drive defensively and sound your horn on blind bends."
        ],
        coordinates: { x: 64, y: 85 },
        tags: ["Tea Garden", "Misty Meadows"]
      },
      {
        id: "s_mu_ka",
        name: "Munnar to Kattadippara Rock View 1",
        distance: "37 Km",
        duration: "1hr 40mins",
        expectedPrice: 100,
        description: "Unravel this hidden spot! High wind velocity rock summit giving 360-degree views of cardamom cultivations.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "High wind speeds can throw off balance. Avoid standing close to unbarricaded edges."
        ],
        coordinates: { x: 68, y: 87 },
        tags: ["Hidden Gym", "High Wind"]
      },
      {
        id: "s_ka_at",
        name: "Kattadippara to Athirappilly Water Falls",
        distance: "126 Km",
        duration: "4 hours",
        expectedPrice: 1200,
        description: "Behold the 'Niagara of India'. This massive river waterfall plunges into deep rainforest in majestic force.",
        image: "https://images.unsplash.com/photo-1595156449174-884ec261ed7b?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Absolutely DO NOT cross security rails for swimming or selfies. Flash floods are common in July monsoons.",
          "Monkeys will snatch open food packs or wallets. Keep backpacks fully zipped."
        ],
        coordinates: { x: 62, y: 92 },
        tags: ["Mighty Fall", "Rainforest"]
      }
    ]
  },
  {
    dayNumber: 5,
    title: "Temple Chants & Sacred Coasts",
    routeSummary: "Athirappilly ➔ Guruvayur Temple",
    generalPrecautions: [
      "Shorter driving today (2hr 40m). Perfect to rest and dried out damp clothes.",
      "Check temple timings! Guruvayur temple queue gates close briefly in the afternoon."
    ],
    bannerImage: "https://images.unsplash.com/photo-1609137144814-722cf2829215?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_at_gu",
        name: "Athirappilly to Guruvayur Temple",
        distance: "86 Km",
        duration: "2hr 40mins",
        expectedPrice: 400,
        description: "Travel from nature's wild side to Kerala's premier spiritual town, holding the massive golden temple of Sree Krishna.",
        image: "https://images.unsplash.com/photo-1601579621414-b8166c3a109a?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Strict temple dress norms: Men should wear Kerala Mundu/Dhoti (must go bare-chested inside); Women must wear Sarees/Salwar suits.",
          "Mobile phones and smart watches are entirely prohibited. Deposit them at lock counters outside."
        ],
        coordinates: { x: 50, y: 94 },
        tags: ["Spiritual", "Aesthetic Ritual"]
      }
    ]
  },
  {
    dayNumber: 6,
    title: "Chasing Wild Carnivores & Historic Palace",
    routeSummary: "Guruvayur ➔ Bandipur Tiger Reserve ➔ Mysuru Palace",
    generalPrecautions: [
      "Cross back into Karnataka. Drive carefully through forest sectors.",
      "Do not step down or leave car windows open while traversing Tiger Reserve roads."
    ],
    bannerImage: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_gu_ba",
        name: "Guruvayur to Bandipur National Park Safari",
        distance: "210 Km",
        duration: "5hr 30mins",
        expectedPrice: 1800, // fuel & optional safari fee
        description: "Climb through Nilgiri buffer zone forest to check in for a Tiger and Elephant Reserve drive-through/safari.",
        image: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Overtaking, blowing horns, or taking photos of wild animals alongside highway is illegal and carries huge fines.",
          "Monsoon safari might face delays depending on waterlogging inside trails."
        ],
        coordinates: { x: 38, y: 62 },
        tags: ["Wildlife Sanctuary", "Scenic Forest"],
        bookingNeeded: true,
        bookingReason: "Forest Safari spots are highly regulated with capped seat quotas. For a large group of 11 members, advance booking on the Karnataka Forest Dept portal is critical to sit together on the same bus/jeep.",
        bookingFeeType: "Per Person",
        bookingFeePerMember: 350,
        bookingWindow: "15 to 30 days early"
      },
      {
        id: "s_ba_my",
        name: "Bandipur to Mysuru Palace standard visit",
        distance: "80 Km",
        duration: "1hr 50mins",
        expectedPrice: 450,
        description: "Arrive at historical Mysore and experience the stunning Indo-Saracenic Palace, spectacularly illuminated on Sunday evenings.",
        image: "https://images.unsplash.com/photo-1590766948561-f3b140cc53ed?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Strict shoes-off inside high halls; carry a slip-bag or buy shoe-cover tickets.",
          "Keep high defense against local pushy guide merchants in palace parameters."
        ],
        coordinates: { x: 34, y: 49 },
        tags: ["Royal Heritage", "Lighting Display"]
      }
    ]
  },
  {
    dayNumber: 7,
    title: "Grand Corridor Returns & Misty Caps",
    routeSummary: "Mysuru ➔ Nandi Hills (Bangalore Bypass) ➔ Hyderabad",
    generalPrecautions: [
      "Closing the loop back to Hyderabad. Long driving stretch of 715+ km.",
      "Check state speed monitoring cameras on the Bangalore bypass. Speed limit signs are strictly checked."
    ],
    bannerImage: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&q=80&w=1200",
    stops: [
      {
        id: "s_my_na",
        name: "Mysuru to Nandi Hills (Bangalore Bypass)",
        distance: "185 Km",
        duration: "3hr 30mins",
        expectedPrice: 1200,
        description: "Bypass Bangalore's main city hustle and rise up into the Nandi peak fort for misty, wind-blown hilltop views.",
        image: "https://images.unsplash.com/photo-1588668214407-6eb952709904?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Nandi Hills entry gate closes if fog levels go heavy. Carry warm windcheater jackets.",
          "Beware of tricky resident monkeys; they can steal sunglasses and food within seconds."
        ],
        coordinates: { x: 42, y: 38 },
        tags: ["Fort peak", "Misty Breeze"]
      },
      {
        id: "s_na_hy",
        name: "Nandi Hills back to Hyderabad Home",
        distance: "530 Km",
        duration: "7hr 30mins",
        expectedPrice: 4500, // fuel & tolls
        description: "Zip along the sleek NH44 corridor northward, watching flat plains and rocky boulder landscapes as you return to Hyderabad.",
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=600",
        precautions: [
          "Cruising speeds are consistent. Make stops at safe, certified food courts every 2 hours to wash face.",
          "Ensure FASTag is topped up to avoid double-tax fines on tolls."
        ],
        coordinates: { x: 35, y: 12 },
        tags: ["Highway Cruiser", "End of trip"]
      }
    ]
  }
];

export const SUGGESTED_MISSED_PLACES: { [key: number]: Stopover[] } = {
  1: [
    {
      id: "suggested_mullayanagiri",
      name: "Mullayanagiri Peak (Chikkamagaluru)",
      expectedPrice: 200,
      description: "The highest peak in Karnataka, situated in Baba Budangiri range. Ideal altitude hike in chilly mountain breeze.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
      precautions: ["Visibility in July drops to less than 5 meters due to thick clouds. Use hazard lights consistently.", "Steep narrow paths."],
      coordinates: { x: 19, y: 25 },
      tags: ["Highest Peak", "Scenic Fog"],
      isSuggested: true
    },
    {
      id: "suggested_hebbe_falls",
      name: "Hebbe Waterfalls (Chikkamagaluru)",
      expectedPrice: 500, // jeep charge
      description: "Hidden deep inside tea estates, water flows in two stages forming incredibly clean freshwater streams.",
      image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=600",
      precautions: ["Strictly accessible only via certified forest department 4WD jeeps.", "Expect heavy mud splashing."],
      coordinates: { x: 17, y: 29 },
      tags: ["Forest Fall", "Adventure Jeep"],
      isSuggested: true
    }
  ],
  2: [
    {
      id: "suggested_abbey_falls",
      name: "Abbey Water Falls (Coorg)",
      expectedPrice: 100,
      description: "Water cascades down steep visual slate rocks inside spice plantations; features an elegant hanging footbridge.",
      image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=600",
      precautions: ["The pathway from car parking is highly slippery; walk slowly.", "Stepping inside the flowing river is strictly disallowed."],
      coordinates: { x: 20, y: 53 },
      tags: ["Waterfall", "Spice Gardens"],
      isSuggested: true
    },
    {
      id: "suggested_banasura",
      name: "Banasura Sagar Dam (Wayanad)",
      expectedPrice: 350,
      description: "The largest earth dam in India and second largest in Asia. Beautiful island spikes rising from the reservoir lake.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600",
      precautions: ["Speed boating services shut down temporarily during active thunderstorms or rain showers."],
      coordinates: { x: 28, y: 66 },
      tags: ["Earth Dam", "Boating Lake"],
      isSuggested: true
    }
  ],
  3: [
    {
      id: "suggested_doddabetta",
      name: "Doddabetta Peak (Ooty)",
      expectedPrice: 120,
      description: "The highest mountain in Nilgiri hills peak, boasting a high altitude telescope house observatory.",
      image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=600",
      precautions: ["Can be extremely crowded on weekends. Shield camera lenses from dense mist water drops."],
      coordinates: { x: 42, y: 74 },
      tags: ["Highest Observation", "Misty Vibe"],
      isSuggested: true
    },
    {
      id: "suggested_pykara",
      name: "Pykara Lake & Waterfalls (Ooty)",
      expectedPrice: 350,
      description: "Scenic pristine pine-wood forest hills hugging a clean high mountain river and motorboat station.",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      precautions: ["Strict life-jacket compliance is maintained on speed speedboats.", "Pine forests harbor sneaky monkeys."],
      coordinates: { x: 40, y: 71 },
      tags: ["Pristine Lake", "Boating Escapade"],
      isSuggested: true
    }
  ],
  4: [
    {
      id: "suggested_coakers",
      name: "Coaker's Walk (Kodaikanal)",
      expectedPrice: 50,
      description: "A paved pedestrian edge path carved into mountainside margins, giving grand outlooks of plain layouts below.",
      image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=600",
      precautions: ["Monsoon showers arrive in minutes; carry a portable pocket rain poncho at all times."],
      coordinates: { x: 57, y: 81 },
      tags: ["Mountain Rim Walk", "Scenic Horizons"],
      isSuggested: true
    },
    {
      id: "suggested_eravikulam",
      name: "Eravikulam National Park (Munnar)",
      expectedPrice: 250,
      description: "High rolling grasslands home to the endangered Nilgiri Tahr mountain goat species and Neelakurinji blossoms.",
      image: "https://images.unsplash.com/photo-1596245830906-cc7640d511ea?auto=format&fit=crop&q=80&w=600",
      precautions: ["Tourists must travel inside government green shuttle luxury buses. High wind chill at summit."],
      coordinates: { x: 62, y: 86 },
      tags: ["National Park", "Endangered Wildlife"],
      isSuggested: true,
      bookingNeeded: true,
      bookingReason: "Online ticket booking is highly recommended on the Kerala Forest portal. Daily admissions are capped and with 11 people, spot tickets are highly risky.",
      bookingFeeType: "Per Person",
      bookingFeePerMember: 250,
      bookingWindow: "2 to 10 days early"
    }
  ],
  5: [
    {
      id: "suggested_elephant_sanctuary",
      name: "Punnathurkotta Elephant Sanctuary (Guruvayur)",
      expectedPrice: 100,
      description: "Fort grounds that house and care for over 60 majestic Temple Elephants in Guruvayur trust care.",
      image: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=600",
      precautions: ["Never cross the yellow ropes bordering each giant tusker. Follow caretakers safety signs at all costs."],
      coordinates: { x: 48, y: 96 },
      tags: ["Elephant Realm", "Culture"],
      isSuggested: true
    },
    {
      id: "suggested_chavakkad",
      name: "Chavakkad Sunset Estuary (Guruvayur)",
      expectedPrice: 50,
      description: "Scenic coconut fringed fishing beach where high river waters merge in a visual estuary delta.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
      precautions: ["Monsoon seas are erratic and extremely aggressive. Avoid taking footing near waves or breakwaters."],
      coordinates: { x: 47, y: 92 },
      tags: ["Sunset Beach", "Estuary Delta"],
      isSuggested: true
    }
  ],
  6: [],
  7: []
};

export const DEFAULT_BUDGET_ITEMS: BudgetItem[] = [
  { id: 'b1', dayNumber: 1, category: 'Fuel', name: 'Hyderabad to Chikkamagaluru Fuel Refill', amount: 4800, notes: 'Full tank Petrol' },
  { id: 'b2', dayNumber: 1, category: 'Stay', name: 'Coorg Coffee Resort Stay (Night 1)', amount: 4500, notes: 'Cozy mountain cottages' },
  { id: 'b3', dayNumber: 2, category: 'Tickets', name: 'Interstate Road Taxes / Border Permits', amount: 350, notes: 'KL & TN borders' },
  { id: 'b4', dayNumber: 2, category: 'Stay', name: 'Ooty Tea Garden Vista Lodge (Night 2)', amount: 3800, notes: 'Beautiful pine woods location' },
  { id: 'b5', dayNumber: 3, category: 'Food', name: 'Ooty Steaming Briyani & Hot chocolates for crew', amount: 1200, notes: 'Warm comfort dinners' },
  { id: 'b6', dayNumber: 3, category: 'Stay', name: 'Kodaikanal Valley View Chalet (Night 3)', amount: 4200, notes: 'Overlooking Kodaikanal Lake clouds' },
  { id: 'b7', dayNumber: 4, category: 'Tickets', name: 'Kolukkumalai Sunrise 4x4 Offroad Jeep Hire', amount: 2500, notes: 'Local mandatory 4-wheeler driver' },
  { id: 'b8', dayNumber: 4, category: 'Stay', name: 'Athirappilly Rainforest Chalets (Night 4)', amount: 5000, notes: 'Waking up to roaring sound of waterfalls' },
  { id: 'b9', dayNumber: 5, category: 'Stay', name: 'Guruvayur Devaswom Pilgrim Stay (Night 5)', amount: 1500, notes: 'Basic neat rooms near temple parameters' },
  { id: 'b10', dayNumber: 6, category: 'Tickets', name: 'Bandipur Forest Jeep Safari Booking', amount: 1800, notes: 'Eco-tourism tickets for 4 persons' },
  { id: 'b11', dayNumber: 6, category: 'Stay', name: 'Mysuru Heritage Palace Mansion Stay (Night 6)', amount: 3200, notes: 'Near the Palace gates' },
  { id: 'b12', dayNumber: 7, category: 'Fuel', name: 'Return Corridor Express Fuel Topup', amount: 5000, notes: 'Express highway high cruising fuel' },
];
