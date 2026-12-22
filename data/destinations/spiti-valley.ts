import type { Destination } from './types';

export default {
    id: "spiti-valley",
    status: "published",
    tier: "standard",
    title: "Spiti Valley",
    name: "Spiti Valley",
    state: "himachal-pradesh",
    region: "North",
    treasures: [
      "places",
      "nature",
      "culture"
    ],
    treasureTags: [
      "places",
      "nature",
      "culture"
    ],
    moods: [
      "Mountains",
      "Offbeat"
    ],
    tagline: "A middle land of high desert, prayer, and silence.",
    lastVerified: "2026-12-21",
    quickFacts: {
      idealDuration: "7 to 10 days",
      bestSeason: "Route and weather dependent",
      nearestAirport: "Bhuntar Airport (KUU)",
      nearestRailway: "Shimla / Chandigarh",
      languages: [
        "Spiti Bhoti",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "The main travel window varies by route and weather. The Manali approach depends on Kunzum access; the Kinnaur road can also be interrupted. Check district updates immediately before travel.",
          months: [
            5,
            6,
            7,
            8,
            9,
            10
          ]
        },
        sources: [
          {
            label: "Himachal Tourism - Lahaul and Spiti",
            url: "https://himachaltourism.gov.in/destination/lahaul-spiti/"
          },
          {
            label: "District Lahaul and Spiti Administration",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Bhuntar Airport (Kullu-Manali Airport)",
          iata: "KUU",
          city: "Kullu",
          summary: "Verify current flights with the airline and confirm onward ground transport before booking."
        },
        sources: [
          {
            label: "Himachal Tourism - How to Reach Lahaul & Spiti",
            url: "https://himachaltourism.gov.in/"
          },
          {
            label: "District Lahaul and Spiti - Transport",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-11-24"
      },
      nearestRailway: {
        value: {
          station: "Shimla Railway Station / Chandigarh Junction (CDG)",
          summary: "Shimla (~412 km) has a narrow-gauge toy train station from Kalka. Chandigarh Junction (~440 km) is the nearest major broad-gauge railhead connecting to all major Indian cities."
        },
        sources: [
          {
            label: "Himachal Tourism - Accessibility",
            url: "https://himachaltourism.gov.in/"
          },
          {
            label: "District Lahaul and Spiti Administration",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-11-24"
      },
      roads: {
        value: {
          summary: "Approaches run via Shimla and Kinnaur or via Manali and Kunzum. Kunzum access depends on snow, maintenance and road orders. Check the district road-status page and confirm the complete intended route before departing."
        },
        sources: [
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          },
          {
            label: "Lahaul and Spiti district · Road status",
            url: "https://hplahaulspiti.nic.in/road-status/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      permits: {
        value: {
          summary: "Himachal Tourism identifies permit requirements for foreign travellers on the Shimla–Kinnaur approach. Confirm requirements for your passport and exact route with the district administration before booking."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          },
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      altitude: {
        value: {
          base: {
            label: "Kaza base elevation",
            elevation: "~3,800 m"
          },
          highPoint: {
            label: "Kunzum Pass",
            elevation: "4,551 m"
          },
          advice: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
        },
        sources: [
          {
            label: "CDC Yellow Book · High-altitude travel",
            url: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"
          },
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      heritage: {
        value: {
          summary: "Key, Dhankar and Tabo are distinct monastic sites. Dhankar was the historic capital of Spiti and stands above the left bank of the Spiti River."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          },
          {
            label: "District Lahaul and Spiti",
            url: "https://hplahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Himachal Tourism documents Stod Bhoti in Spiti and describes masked chham dances in the monastic festival calendar. Attendance depends on the host monastery and date."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Himachal Tourism describes Tibetan-style thukpa and momos among the foods available in Spiti."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "The Pin Valley excursion branches off the main Spiti corridor and enters a high-altitude landscape. Confirm park access and avoid disturbing wildlife or collecting natural material."
        },
        sources: [
          {
            label: "Himachal Pradesh regional plan · Spiti",
            url: "https://tcp.hp.gov.in/Application/uploadDocuments/news/News20250205_123842.pdf"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    images: [
      "himachal-pradesh-spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827"
    ],
    gallery: [
      "himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169",
      "himachal-pradesh-spiti-valley-dhankar-gompa-14-gje-66655426",
      "himachal-pradesh-spiti-valley-buddha-statue-at-langza-village-spiti-valley-49809881",
      "himachal-pradesh-spiti-valley-horses-in-a-field-in-mudh-himachal-pradesh-india-82677912"
    ],
    whyVisit: [
      "The Spiti River cuts across a high, dry valley where fields and settlements occupy the relatively level ground between steep slopes. Kaza is a service centre for exploring this dispersed landscape. From the road, terraces and ribbons of green make the small scale of cultivable land visible against the bare rock.",
      "Key, Dhankar and Tabo tell different stories through their settings and buildings. Key climbs a spur above the river; Dhankar stands above eroded cliffs; Tabo is low and close to the valley floor. Visit with the permission of caretakers, and leave time in the itinerary for acclimatisation, weather and road closures."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Read the valley from Kaza",
          body: "Start with a short outing at the elevation you have already reached and notice how cultivated plots follow the water."
        },
        {
          title: "Visit Key Monastery respectfully",
          body: "Ask which courtyards are open. Give worshippers space and follow photography restrictions."
        },
        {
          title: "Compare Dhankar and Tabo",
          body: "Allow separate visits for the cliffside settlement and the valley-floor monastery. Confirm road and heritage access ahead."
        },
        {
          title: "Look across Langza’s uplands",
          body: "From public paths, observe the village, statue and open mountain slopes. Leave fossils and stones in place."
        },
        {
          title: "Explore Pin Valley when access permits",
          body: "Check the road and any park rules before travelling toward Mudh. Stay on established roads and paths."
        }
      ],
      nearby: [
        {
          id: "kaza",
          blurb: "The administrative heart of Spiti Valley, home to a bustling market, local bakeries, fuel pumps, and the starting point for high village loops."
        },
        {
          id: "tabo",
          blurb: "A quiet valley village centered on the ancient mud monastery founded in 996 CE, famous for its historic meditation caves."
        },
        {
          id: "chandratal",
          blurb: "A spectacular crescent-shaped glacial lake at 4,300 metres along the Kunzum-Manali route, known for striking color changes throughout the day."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Overland access is strictly mountain-road based. Enter via Shimla and Kinnaur for gradual altitude adjustment, or take the shorter, seasonal Manali-Kunzum highway during summer months.",
        ferryRoutes: "HRTC (Himachal Road Transport Corporation) runs regular mountain buses connecting Shimla, Reckong Peo, Kaza, and Manali during the summer window.",
        acclimatisation: "Pacing advisory: Spend at least 2 nights ascending through Kinnaur (Kalpa/Nako) before reaching Kaza (3,800 m) to ensure safe physiological acclimatisation to thin mountain air."
      },
      stayAndEat: {
        stay: [
          {
            title: "Village homestays",
            body: "Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals."
          },
          {
            title: "Guesthouses & small hotels",
            body: "Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets."
          },
          {
            title: "Seasonal camps",
            body: "Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness."
          }
        ],
        eat: [
          {
            title: "Tsampa & Barley dishes",
            body: "Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple."
          },
          {
            title: "Thukpa & Thenthuk",
            body: "Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings."
          },
          {
            title: "Butter tea & Seabuckthorn",
            body: "Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Responsible travel & waste rules",
          body: "Spiti is an ecologically fragile cold desert. Single-use plastic bottles should be strictly avoided; carry refillable flasks and pack out all non-biodegradable waste to major road junctions."
        },
        {
          title: "Monastery & village etiquette",
          body: "Dress modestly, remove footwear before entering prayer halls, circumambulate stupas and mani walls clockwise, and always request permission before taking photos of monks or inside shrines."
        },
        {
          title: "What to pack & seasonal care",
          body: "Bring thermal layers, windproof and fleece jackets, high-SPF sunscreen, UV-rated sunglasses, lip balm, broad-spectrum cold medication, and sturdy hiking shoes."
        }
      ]
    },
    practicalGuide: {
      houseboatAccess: "Use Kaza as a service base and plan short day trips only after acclimatising. Seek current road and fuel information locally.",
      ferryRoutes: "Confirm road status and permits for the full itinerary. Do not assume a through-route via Kunzum.",
      acclimatisation: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
    },
    stayAndEat: {
      stay: [
        {
          title: "Village homestays",
          body: "Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals."
        },
        {
          title: "Guesthouses & small hotels",
          body: "Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets."
        },
        {
          title: "Seasonal camps",
          body: "Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness."
        }
      ],
      eat: [
        {
          title: "Tsampa & Barley dishes",
          body: "Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple."
        },
        {
          title: "Thukpa & Thenthuk",
          body: "Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings."
        },
        {
          title: "Butter tea & Seabuckthorn",
          body: "Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C."
        }
      ]
    },
    travellerNotes: [
      {
        title: "Allow time for acclimatisation",
        body: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
      },
      {
        title: "Follow monastery guidance",
        body: "Ask before entering prayer halls or photographing interiors, and avoid interrupting worship."
      },
      {
        title: "Leave the landscape intact",
        body: "Pack out waste. Avoid off-track driving and do not collect fossils or disturb wildlife."
      }
    ],
    nearby: [
      "kaza",
      "tabo",
      "chandratal"
    ]
  } satisfies Destination;
