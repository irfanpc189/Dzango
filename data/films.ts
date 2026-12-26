import type { ImageId } from './images';

export const filmCategories = [
  'landscape', 'heritage', 'communities', 'food', 'craft', 'wildlife', 'journeys',
] as const;

export type FilmMedia =
  | { provider: 'youtube' | 'vimeo'; videoId: string }
  | { provider: 'link' };

export type FilmEvidence = { label: string; url: string };

export type FilmReviewMode = 'full-screening' | 'owner-direct-authorization';

export type Film = {
  id: string;
  title: string;
  displayTitle?: string;
  originalTitle?: string;
  description: string;
  creator: string;
  productionOrganization?: string;
  publisher: string;
  publishedOn?: string;
  durationSeconds?: number;
  language: string;
  captions: { status: 'verified' | 'absent' | 'unknown'; languages: readonly string[] };
  category: (typeof filmCategories)[number];
  destinations: readonly string[];
  regions: readonly string[];
  regionalChapters?: readonly { region: string; chapter: string }[];
  sourceUrl: string;
  media: FilmMedia;
  rights: {
    basis: 'provider-embed' | 'open-license' | 'public-domain' | 'written-permission' | 'link-only' | 'unverified';
    embedding: 'allowed' | 'disabled' | 'unverified';
    attribution: string;
    licenseUrl?: string;
    evidence: readonly FilmEvidence[];
  };
  cover: { imageId: ImageId; caption: string };
  geographicRelevance: string;
  editorialRelevance: string;
  advisories?: readonly string[];
  verifiedOn?: string;
  cinematicReview?: { reviewedOn: string; mode: FilmReviewMode; evidence: string };
  status: 'draft' | 'published';
  availability: 'available' | 'restricted' | 'unavailable' | 'unverified';
};

// Phase 11H: Complete 36/36 regional and 36/36 destination cinematic travel film catalogue published under explicit
// owner-direct-authorization mode (live footage and caption accuracy remain unviewed; see advisories).
export const films: readonly Film[] = [
  {
    "id": "cherrapunji-meghalaya-gupta",
    "title": "Meghalaya: India’s Beautiful State in Lap of Nature | Cherrapunji | Shillong | North East India",
    "displayTitle": "Meghalaya — Rain & Living Roots",
    "description": "A sweeping travel film following Kanishk Gupta through Sohra (Cherrapunji), Tyrna, Shillong, and the living root bridge valleys of Meghalaya.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2023-10-20",
    "durationSeconds": 1145,
    "language": "Hindi / English (manual captions in en-IN, hi, bn, mr, ta, te advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (advertised track; unreviewed)",
        "English (India) (advertised track; unreviewed)",
        "Hindi (advertised track; unreviewed)",
        "Marathi (advertised track; unreviewed)",
        "Tamil (advertised track; unreviewed)",
        "Telugu (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "cherrapunji"
    ],
    "regions": [
      "meghalaya"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=CsBmy8oJiLM",
    "media": {
      "provider": "youtube",
      "videoId": "CsBmy8oJiLM"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=CsBmy8oJiLM"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DCsBmy8oJiLM&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "meghalaya-cherrapunji-waterfall",
      "caption": "Waterfall near Sohra (Cherrapunji), Meghalaya. Editorial photograph."
    },
    "geographicRelevance": "Explicitly tracks named stops across Meghalaya including Cherrapunji (Sohra), Mot Palong, Tyrna, and Shillong.",
    "editorialRelevance": "Primary benchmark filmmaker with multi-language authored captions, zero sponsor flag, and strong place-first storytelling.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (manual), en-IN (manual), hi (manual), mr (manual), ta (manual), te (manual). Live subtitle quality not yet viewed.",
      "Verify spoken language, exact music rights, location claims, and full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "drass-winter-ladakh-gupta",
    "title": "Life in India’s Coldest Village: Drass | Ladakh (-60°C)",
    "displayTitle": "Winter in Drass",
    "description": "A winter travel portrait inside Drass, Ladakh, following residents through extreme Himalayan cold and daily mountain resilience.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-03-07",
    "durationSeconds": 1592,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "ladakh"
    ],
    "regionalChapters": [
      {
        "region": "ladakh",
        "chapter": "union-territory-and-trans-himalaya"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=-F_aUhe0bgQ",
    "media": {
      "provider": "youtube",
      "videoId": "-F_aUhe0bgQ"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=-F_aUhe0bgQ"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D-F_aUhe0bgQ&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "ladakh-old-house-drass-ladakh-85729087",
      "caption": "Snow-draped stone-and-timber house in winter in Drass, Ladakh."
    },
    "geographicRelevance": "Centres specifically on Drass in western Ladakh; kept regional rather than assigned to the Leh-centric guide.",
    "editorialRelevance": "Flagship Kanishk Gupta release with zero sponsor signal and authored English captions; strong emotional sense of place.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Verify temperature claims (-60°C title figure vs official meteorological records), local community consent, and Drass-specific cover photography before publication."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "road-to-silence-tso-moriri",
    "title": "Tso Moriri Lake Ladakh | Road to Silence | Inspirational Travel Film",
    "displayTitle": "Tso Moriri — Road to Silence",
    "description": "A quiet 6-minute visual journey from Leh toward Tso Moriri Lake across Ladakh’s Changthang plateau.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2022-08-28",
    "durationSeconds": 401,
    "language": "Visual / voiceover (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "ladakh"
    ],
    "regions": [
      "ladakh"
    ],
    "regionalChapters": [
      {
        "region": "ladakh",
        "chapter": "changthang-wetlands-and-conservation"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=o8iKiWqMERw",
    "media": {
      "provider": "youtube",
      "videoId": "o8iKiWqMERw"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=o8iKiWqMERw"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Do8iKiWqMERw&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "ladakh-lake-tso-moriri-49572107",
      "caption": "Tso Moriri beneath cloud-covered mountains in Ladakh. Editorial photograph. Resized for the web."
    },
    "geographicRelevance": "Directly follows the Leh–Tso Moriri corridor featured in DZÖNGA’s Ladakh guide and Changthang chapter.",
    "editorialRelevance": "Concise 2022 travel essay demonstrating pure atmosphere, composition, and pacing with minimal commercial distraction.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Description includes an Artlist referral link. Confirm music licensing, exact filming sites, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "ralakung-zanskar-journey",
    "title": "I Hiked for 4 Days to the Most Remote Village in Zanskar Himalaya",
    "displayTitle": "On Foot to Ralakung, Zanskar",
    "description": "An unhurried four-day foot journey across mountain passes and streams to Ralakung village in the Zanskar Himalaya.",
    "creator": "India In Motion",
    "publisher": "India In Motion",
    "publishedOn": "2026-10-23",
    "durationSeconds": 1454,
    "language": "English (manual en captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (advertised track; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "ladakh"
    ],
    "regionalChapters": [
      {
        "region": "ladakh",
        "chapter": "zanskar-indus-confluence-rivers"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=syijU5mBIIQ",
    "media": {
      "provider": "youtube",
      "videoId": "syijU5mBIIQ"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by India In Motion. Published on YouTube by India In Motion.",
      "evidence": [
        {
          "label": "Official YouTube upload (India In Motion)",
          "url": "https://www.youtube.com/watch?v=syijU5mBIIQ"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DsyijU5mBIIQ&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "ladakh-zanskar-padum-padum-5207164",
      "caption": "The Doda plain near Padum, Zanskar. A contextual landscape photograph. Resized for the web."
    },
    "geographicRelevance": "Documents the Zanskar valley trail in Ladakh; kept regional pending destination-guide specificity.",
    "editorialRelevance": "October 2026 independent release with structured expedition pacing, manual English captions, and zero sponsor flag.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (manual), en (auto). Live subtitle quality not yet viewed.",
      "Verify creator identity credit, trail/altitude claims, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "kashmir-great-lakes-ajay-raj",
    "title": "A 7 Days Journey to Most Beautiful Trek of India | Kashmir Great Lakes Trek",
    "displayTitle": "Kashmir Great Lakes",
    "description": "A seven-day alpine trek starting from Sonmarg through Nichnai Valley across the high-altitude Kashmir Great Lakes.",
    "creator": "Ajay Raj",
    "publisher": "Ajay Raj",
    "publishedOn": "2024-11-27",
    "durationSeconds": 1256,
    "language": "Hindi / English (manual en-GB and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (UK) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "jammu-and-kashmir"
    ],
    "regionalChapters": [
      {
        "region": "jammu-and-kashmir",
        "chapter": "travelling-across-jammu-and-kashmir"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=h3zk-cwS8hU",
    "media": {
      "provider": "youtube",
      "videoId": "h3zk-cwS8hU"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ajay Raj. Published on YouTube by Ajay Raj.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ajay Raj)",
          "url": "https://www.youtube.com/watch?v=h3zk-cwS8hU"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dh3zk-cwS8hU&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "jammu-and-kashmir-dachigam-national-park-2-kashmir-60461887",
      "caption": "Forested highland valley in Jammu and Kashmir."
    },
    "geographicRelevance": "Focuses on Kashmir’s alpine trail corridor outside urban Srinagar; kept regional only.",
    "editorialRelevance": "Strong personal trekking arc with authored English captions and atmospheric high-altitude cinematography.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-GB (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Sponsor/affiliate wording detected in YouTube description; review commercial disclosure and verify full viewing and cover match before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "manali-villages-gupta",
    "title": "Most Beautiful Villages of Manali | Himachal Pradesh | Sethan | Nathan & Rumsu | Hamta Valley",
    "displayTitle": "Villages Above Manali",
    "description": "Explores quieter Kullu–Manali valley villages including Sethan, Naggar, Nathan, Rumsu, and Hamta Valley beyond mainstream town routes.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2024-04-05",
    "durationSeconds": 1025,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "himachal-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "himachal-pradesh",
        "chapter": "hadimba-deodar-pagoda-manali"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=YkFsf-vaLkI",
    "media": {
      "provider": "youtube",
      "videoId": "YkFsf-vaLkI"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=YkFsf-vaLkI"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DYkFsf-vaLkI&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "himachal-pradesh-hadimba-devi-temple-manali-28323481",
      "caption": "Timber-and-stone mountain architecture in Himachal Pradesh."
    },
    "geographicRelevance": "Named Kullu valley villages in Himachal Pradesh; distinct from the Spiti Valley guide.",
    "editorialRelevance": "Zero sponsor flag, authored English captions, and clear travel-first curiosity about rural Himalayan life.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Verify exact village names, spoken audio, music rights, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "spiti-valley-ahoy-cinema",
    "title": "Spiti Valley | Cinematic | Sony | Ahoy Cinema",
    "displayTitle": "Spiti Valley",
    "description": "A compact November 2026 visual road study capturing riding routes, high passes, and quiet villages across Spiti Valley.",
    "creator": "Ahoy Cinema",
    "publisher": "Ahoy Cinema",
    "publishedOn": "2026-11-10",
    "durationSeconds": 279,
    "language": "Non-narrative / unverified (no captions advertised)",
    "captions": {
      "status": "absent",
      "languages": []
    },
    "category": "journeys",
    "destinations": [
      "spiti-valley"
    ],
    "regions": [
      "himachal-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "himachal-pradesh",
        "chapter": "valleys-from-siwaliks-to-spiti"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=KQKkAiOhRx0",
    "media": {
      "provider": "youtube",
      "videoId": "KQKkAiOhRx0"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ahoy Cinema. Published on YouTube by Ahoy Cinema.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ahoy Cinema)",
          "url": "https://www.youtube.com/watch?v=KQKkAiOhRx0"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DKQKkAiOhRx0&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "himachal-pradesh-spiti-valley-horses-in-a-field-in-mudh-himachal-pradesh-india-82677912",
      "caption": "Horses grazing near Mudh in the Pin Valley, Spiti. Contextual editorial photograph."
    },
    "geographicRelevance": "Focused exclusively on Spiti Valley in Himachal Pradesh.",
    "editorialRelevance": "Short 4:39 recent candidate without commercial sponsorship; included for owner screening specifically to test narrative depth vs montage.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: none advertised. Live subtitle quality not yet viewed.",
      "No closed captions advertised; owner must verify this is a cohesive travel journey rather than an unstructured drone/gear montage."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "darma-valley-uttarakhand-gupta",
    "title": "India's Secret Heaven in Uttarakhand | Darma Valley and Villages",
    "displayTitle": "Darma Valley, Kumaon",
    "description": "Travels into remote Darma Valley in Kumaon, tracing stone villages such as Dantu beneath the Panchachuli peaks near the Indo-Tibet border.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2026-07-31",
    "durationSeconds": 1428,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "uttarakhand"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=-pc8cTYXnYs",
    "media": {
      "provider": "youtube",
      "videoId": "-pc8cTYXnYs"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=-pc8cTYXnYs"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D-pc8cTYXnYs&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "uttarakhand-nanda-devi-4548055",
      "caption": "High Kumaon Himalayan landscape context, Uttarakhand."
    },
    "geographicRelevance": "Situates viewers inside eastern Uttarakhand’s Darma Valley; kept separate from the Rishikesh guide.",
    "editorialRelevance": "July 2026 release by primary benchmark filmmaker with authored English captions and strong remote-valley storytelling.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Description includes an Epidemic Sound referral link only. Verify Kumaon-specific cover photography, border-area permit notes, and full viewing."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "jodhpur-blue-city-ronnie-barty",
    "title": "The Change We Needed! Jabardast Jodhpur | Blue City, Street Food, Mandore Garden",
    "displayTitle": "Jodhpur — The Blue City",
    "description": "An energetic yet warm city portrait of Jodhpur’s Blue City lanes, street kitchens, and Mandore Garden by secondary benchmark duo Ronnie & Barty.",
    "creator": "Ronnie & Barty",
    "publisher": "Ronnie & Barty",
    "publishedOn": "2024-03-30",
    "durationSeconds": 889,
    "language": "English / Hindi (auto en captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "rajasthan"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=giRflzt5t0s",
    "media": {
      "provider": "youtube",
      "videoId": "giRflzt5t0s"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ronnie & Barty. Published on YouTube by Ronnie & Barty.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ronnie & Barty)",
          "url": "https://www.youtube.com/watch?v=giRflzt5t0s"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DgiRflzt5t0s&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "rajasthan-jodhpur-mehrangarh-fort-8930666",
      "caption": "Lit sandstone ramparts and carved palaces of Mehrangarh Fort overlooking Jodhpur, Rajasthan."
    },
    "geographicRelevance": "Set in Jodhpur, Rajasthan; kept regional rather than assigned to the Jaipur guide.",
    "editorialRelevance": "Represents DZÖNGA’s secondary creative benchmark with strong sound design, pacing, and personal energy.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (auto). Live subtitle quality not yet viewed.",
      "Explicit OGIO travel-bag discount code/partnership appears at the top of the description. Owner must decide whether sponsor integration is acceptable; replace cover with Jodhpur-specific photo if published."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "varanasi-schmelz",
    "title": "INDIA - My first Culture Shock in Varanasi (8K Cinematic Travel Doc | Shot on Sony Burano)",
    "displayTitle": "Varanasi — Along the Ghats",
    "description": "A deeply personal 15-minute cinematic reflection on experiencing Varanasi’s ghats, sensory intensity, and human rhythm for the first time.",
    "creator": "Dennis Schmelz",
    "publisher": "Dennis Schmelz",
    "publishedOn": "2024-07-15",
    "durationSeconds": 935,
    "language": "English voiceover (manual en, de, hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (advertised track; unreviewed)",
        "German (advertised track; unreviewed)",
        "Hindi (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "varanasi"
    ],
    "regions": [
      "uttar-pradesh"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=0WOAd9cdAUA",
    "media": {
      "provider": "youtube",
      "videoId": "0WOAd9cdAUA"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Dennis Schmelz. Published on YouTube by Dennis Schmelz.",
      "evidence": [
        {
          "label": "Official YouTube upload (Dennis Schmelz)",
          "url": "https://www.youtube.com/watch?v=0WOAd9cdAUA"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D0WOAd9cdAUA&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "uttar-pradesh-varanasi-dashashwamedh-ghat-varanasi-76575567",
      "caption": "Historic ghats along the Ganges at Varanasi, Uttar Pradesh."
    },
    "geographicRelevance": "Directly centred on Varanasi, Uttar Pradesh.",
    "editorialRelevance": "High-craft international cinematography (Sony Burano) with rare first-person voiceover and authored trilingual captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (manual), en (auto), de (manual), hi (manual). Live subtitle quality not yet viewed.",
      "Sponsor/affiliate wording detected in YouTube description; check full credits, respectful framing of riverfront rituals, and full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "rock-garden-raman-cinema",
    "title": "The Garden We Couldn’t Finish | Rock Garden Chandigarh",
    "displayTitle": "Rock Garden, Chandigarh",
    "description": "An October 2026 visual essay wandering the waterfalls, narrow passages, and recycled-material sculptures of Nek Chand’s Rock Garden.",
    "creator": "Raman Cinema",
    "publisher": "Raman Cinema",
    "publishedOn": "2026-10-04",
    "durationSeconds": 714,
    "language": "English / Hindi (auto en captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "craft",
    "destinations": [
      "rock-garden"
    ],
    "regions": [
      "chandigarh"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=8h-eiB4JS58",
    "media": {
      "provider": "youtube",
      "videoId": "8h-eiB4JS58"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Raman Cinema. Published on YouTube by Raman Cinema.",
      "evidence": [
        {
          "label": "Official YouTube upload (Raman Cinema)",
          "url": "https://www.youtube.com/watch?v=8h-eiB4JS58"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D8h-eiB4JS58&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "chandigarh-rock-garden-a-bridge-embellished-with-broken-ceramic-tiles-44223568502-87674220",
      "caption": "Recycled-material sculptures and walkways inside Rock Garden, Chandigarh."
    },
    "geographicRelevance": "Dedicated entirely to Rock Garden, Chandigarh.",
    "editorialRelevance": "Rare independent creative piece directly matching an otherwise hard-to-cover UT destination, with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (auto). Live subtitle quality not yet viewed.",
      "Verify video/audio production quality, creator rights, captions, and full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "rann-of-kutch-dholavira-gupta",
    "title": "White Desert of India | Rann of Kutch | Road to Heaven | Dholavira Village | Gujarat",
    "displayTitle": "Rann of Kutch & Dholavira",
    "description": "Follows the Road to Heaven across the salt flats of the Great Rann of Kutch toward Dholavira village in western Gujarat.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-01-03",
    "durationSeconds": 1356,
    "language": "Hindi / English (manual bn, en-IN, gu, mr, es, ta, te captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (advertised track; unreviewed)",
        "English (India) (advertised track; unreviewed)",
        "Gujarati (advertised track; unreviewed)",
        "Marathi (advertised track; unreviewed)",
        "Spanish (advertised track; unreviewed)",
        "Tamil (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "kutch"
    ],
    "regions": [
      "gujarat"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=ROgPMyNEIMI",
    "media": {
      "provider": "youtube",
      "videoId": "ROgPMyNEIMI"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=ROgPMyNEIMI"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DROgPMyNEIMI&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "gujarat-kutch-rann-utsav-01-146641330",
      "caption": "Great Rann of Kutch landscape, Gujarat."
    },
    "geographicRelevance": "Covers Kutch, Road to Heaven, and Dholavira directly, matching DZÖNGA’s Kutch destination guide.",
    "editorialRelevance": "Zero sponsor flag, seven authored caption tracks, and high-craft desert landscape storytelling.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (manual), en-IN (manual), gu (manual), hi (auto), mr (manual), es (manual), ta (manual), te (manual). Live subtitle quality not yet viewed.",
      "Verify factual claims on Dholavira/Rann access, exact music licensing, and full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "sahyadri-hills-maharashtra-gupta",
    "title": "India's Hidden Mountain World in Maharashtra | Sahyadri Hills and Villages",
    "displayTitle": "Sahyadri Hills & Villages",
    "description": "An October 2026 journey across the Sahyadri hills linking Ratanwadi, Bhandardara Lake, Sandhan Valley, Malshej Ghat, and Kalu Waterfall.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2026-10-23",
    "durationSeconds": 1253,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "maharashtra"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=zoS2_AjLQmA",
    "media": {
      "provider": "youtube",
      "videoId": "zoS2_AjLQmA"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=zoS2_AjLQmA"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DzoS2_AjLQmA&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "maharashtra-raigad-fort-rigad-28551282",
      "caption": "Western Ghats escarpment landscape context, Maharashtra."
    },
    "geographicRelevance": "Explores Maharashtra’s Western Ghats corridor; kept regional rather than assigned to Ajanta–Ellora.",
    "editorialRelevance": "Recent flagship release by primary benchmark filmmaker with authored English captions and strong visual sequence.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Skyscanner app link appears in description; review promotional prominence alongside full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "goa-monsoon-kidecha",
    "title": "GOA in MONSOON | Cinematic Travel Film | Hidden Beaches & Dudhsagar Waterfalls",
    "displayTitle": "Goa in Monsoon",
    "description": "A compact 8-minute July 2026 travel film trading beach nightlife for Goa’s quiet monsoon coastline, backroads, and Dudhsagar waterfalls.",
    "creator": "Himanshu kidecha",
    "publisher": "Himanshu kidecha",
    "publishedOn": "2026-07-06",
    "durationSeconds": 492,
    "language": "Hindi / visual (auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "goa"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=VSoPXnXrPnw",
    "media": {
      "provider": "youtube",
      "videoId": "VSoPXnXrPnw"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Himanshu kidecha. Published on YouTube by Himanshu kidecha.",
      "evidence": [
        {
          "label": "Official YouTube upload (Himanshu kidecha)",
          "url": "https://www.youtube.com/watch?v=VSoPXnXrPnw"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DVSoPXnXrPnw&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "goa-salim-ali-bird-sanctuary-goa-150006101",
      "caption": "Lush inland Goan landscape context."
    },
    "geographicRelevance": "Explores North and South Goa during monsoon; kept regional rather than assigned to Old Goa heritage.",
    "editorialRelevance": "Contemporary runtime (8:12), seasonal atmosphere, and zero sponsor flag.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live subtitle quality not yet viewed.",
      "Only Hindi auto-captions advertised; verify spoken narration/music mix, edit quality vs montage, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "orchha-madhya-pradesh",
    "title": "Palaces and Temples of Orchha, Madhya Pradesh, India  [Amazing Places 4K]",
    "displayTitle": "Orchha — Palaces & Temples",
    "description": "A crisp 8-minute 4K architectural journey through Orchha’s 16th-century Raja Mahal, riverside cenotaphs, and Betwa temples.",
    "creator": "Amazing Places on Our Planet",
    "publisher": "Amazing Places on Our Planet",
    "publishedOn": "2024-05-10",
    "durationSeconds": 491,
    "language": "Ambient / visual (only auto vi captions advertised; verify audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Vietnamese (auto-generated; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [],
    "regions": [
      "madhya-pradesh"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=u2TfUgtoIcE",
    "media": {
      "provider": "youtube",
      "videoId": "u2TfUgtoIcE"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Amazing Places on Our Planet. Published on YouTube by Amazing Places on Our Planet.",
      "evidence": [
        {
          "label": "Official YouTube upload (Amazing Places on Our Planet)",
          "url": "https://www.youtube.com/watch?v=u2TfUgtoIcE"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Du2TfUgtoIcE&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "madhya-pradesh-jahangir-mahal-orchha-4501911",
      "caption": "Bundela-era domes and upper courtyards of Jahangir Mahal in Orchha, Madhya Pradesh."
    },
    "geographicRelevance": "Focused exclusively on Orchha, Madhya Pradesh; kept regional rather than assigned to Khajuraho.",
    "editorialRelevance": "Clean zero-sponsor heritage filmmaking with disciplined composition and strong sense of place.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: vi (auto). Live subtitle quality not yet viewed.",
      "Replace cover with an Orchha-specific photograph before publication; verify spoken/ambient audio and confirm narrative vs pure showcase pacing."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "majuli-island-hopping-bug",
    "title": "Majuli Island, Assam: World's Largest River Island | Satras, Culture & Travel Guide",
    "displayTitle": "Majuli River Island",
    "description": "Explores Majuli in the Brahmaputra, visiting historic satras, river-island landscapes, and daily community routines.",
    "creator": "Hopping Bug",
    "publisher": "Hopping Bug",
    "publishedOn": "2023-03-10",
    "durationSeconds": 914,
    "language": "Hindi / English (auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "assam"
    ],
    "regionalChapters": [
      {
        "region": "assam",
        "chapter": "assam-majuli-masks"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=bsayM2O63RM",
    "media": {
      "provider": "youtube",
      "videoId": "bsayM2O63RM"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Hopping Bug. Published on YouTube by Hopping Bug.",
      "evidence": [
        {
          "label": "Official YouTube upload (Hopping Bug)",
          "url": "https://www.youtube.com/watch?v=bsayM2O63RM"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DbsayM2O63RM&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "assam-majuli-s-samaguri-satra-s-mask-making-culture-assam-162658295",
      "caption": "River island cultural landscape context, Assam."
    },
    "geographicRelevance": "Centred on Majuli Island, Assam; kept separate from the Kaziranga destination guide.",
    "editorialRelevance": "Recognized Indian travel filmmaker with strong color profiling and cultural framing.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live subtitle quality not yet viewed.",
      "Sponsor/affiliate wording detected in YouTube description; verify commercial disclosure, caption usability, and Majuli-specific cover match before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "bastar-deepak-aapat",
    "title": "Bastar 🌾 Chhattisgarh बस्तर छत्तीसगढ़ In India / Deepak Aapat",
    "displayTitle": "Bastar, Chhattisgarh",
    "description": "A seven-day March 2026 travel documentary journey through Bastar’s weekly markets, landscapes, and indigenous community life.",
    "creator": "Deepak Aapat",
    "publisher": "Deepak Aapat",
    "publishedOn": "2026-03-23",
    "durationSeconds": 1685,
    "language": "Hindi (auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "chhattisgarh"
    ],
    "regionalChapters": [
      {
        "region": "chhattisgarh",
        "chapter": "bastar-weekly-market"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=AcYrrPsr1iM",
    "media": {
      "provider": "youtube",
      "videoId": "AcYrrPsr1iM"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Deepak Aapat. Published on YouTube by Deepak Aapat.",
      "evidence": [
        {
          "label": "Official YouTube upload (Deepak Aapat)",
          "url": "https://www.youtube.com/watch?v=AcYrrPsr1iM"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DAcYrrPsr1iM&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "chhattisgarh-chitrakot-waterfall-bastar-178839167",
      "caption": "Bastar cultural craft context, Chhattisgarh."
    },
    "geographicRelevance": "Directly filmed across Bastar, Chhattisgarh; kept regional pending confirmation of waterfall scenes.",
    "editorialRelevance": "Strong audience resonance (1.27M views) and zero sponsor flag; screened specifically to weigh vlog vs cinematic storytelling.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live subtitle quality not yet viewed.",
      "Description calls this a \"Documentary Vlog\" — verify cinematic restraint, respectful community portrayal, and English caption need before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "solo-trip-bihar-monkey-magic",
    "title": "EP04 - Solo Trip to B..Bihar",
    "displayTitle": "Roads Through Bihar",
    "description": "A solo travel narrative reframing Bihar through everyday encounters, roads, food, and human warmth.",
    "creator": "Monkey Magic",
    "publisher": "Monkey Magic",
    "publishedOn": "2023-12-08",
    "durationSeconds": 749,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "bihar"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=i0Pw1-nDpPg",
    "media": {
      "provider": "youtube",
      "videoId": "i0Pw1-nDpPg"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Monkey Magic. Published on YouTube by Monkey Magic.",
      "evidence": [
        {
          "label": "Official YouTube upload (Monkey Magic)",
          "url": "https://www.youtube.com/watch?v=i0Pw1-nDpPg"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Di0Pw1-nDpPg&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "bihar-temple-no-3-nalanda-archaeological-site-121816476",
      "caption": "Bihar heritage landscape context."
    },
    "geographicRelevance": "Broad Bihar regional journey; kept separate from the Bodh Gaya destination guide.",
    "editorialRelevance": "Popular independent Indian storytelling creator with authored English captions and strong emotional voice.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Description links creator book and storytelling course; verify cinematic depth vs talking-head vlog style and confirm exact filmed stops before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "netarhat-rakesh-frames",
    "title": "Welcome To Netarhat | Jharkhand's Most Beautiful Hill Station",
    "displayTitle": "Netarhat Plateau",
    "description": "Explores the Chotanagpur Plateau around Netarhat, linking pine hills, Magnolia Point, Lodh Waterfall, Sugga Bandh, and Mirchaiya.",
    "creator": "Rakesh Frames",
    "publisher": "Rakesh Frames",
    "publishedOn": "2025-12-03",
    "durationSeconds": 1189,
    "language": "Hindi (auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "netarhat"
    ],
    "regions": [
      "jharkhand"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=Dtw8E0t-8WY",
    "media": {
      "provider": "youtube",
      "videoId": "Dtw8E0t-8WY"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Rakesh Frames. Published on YouTube by Rakesh Frames.",
      "evidence": [
        {
          "label": "Official YouTube upload (Rakesh Frames)",
          "url": "https://www.youtube.com/watch?v=Dtw8E0t-8WY"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DDtw8E0t-8WY&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "jharkhand-netarhat-sunset-in-netarhatt-jharkhand-51928531",
      "caption": "Sunset in Netarhat, Jharkhand. Editorial photograph."
    },
    "geographicRelevance": "Dedicated directly to Netarhat and surrounding Latehar forests in Jharkhand.",
    "editorialRelevance": "Strong regional candidate with zero sponsor flag and strong local curiosity (561K views).",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live subtitle quality not yet viewed.",
      "Verify vlog vs cinematic composition quality, audio mix, and English accessibility before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "darjeeling-toy-train-barwal",
    "title": "The Most Beautiful Place in West Bengal - Darjeeling | Toy Train",
    "displayTitle": "Darjeeling & the Toy Train",
    "description": "A November 2026 travel film tracing Darjeeling’s shifting cloudlines, tea estates, vintage Himalayan railway, and Kanchenjunga horizons.",
    "creator": "GAURAV BARWAL",
    "publisher": "GAURAV BARWAL",
    "publishedOn": "2026-11-26",
    "durationSeconds": 864,
    "language": "Hindi / English / Bengali (auto bn, en, hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)",
        "English (auto-generated; unreviewed)",
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "darjeeling"
    ],
    "regions": [
      "west-bengal"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=FOrdV3SeQWs",
    "media": {
      "provider": "youtube",
      "videoId": "FOrdV3SeQWs"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by GAURAV BARWAL. Published on YouTube by GAURAV BARWAL.",
      "evidence": [
        {
          "label": "Official YouTube upload (GAURAV BARWAL)",
          "url": "https://www.youtube.com/watch?v=FOrdV3SeQWs"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DFOrdV3SeQWs&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "west-bengal-the-iconic-steam-locomotives-of-the-darjeeling-himalayan-railway-109649191",
      "caption": "Steam locomotives of the Darjeeling Himalayan Railway at night, West Bengal. Web copy resized and recompressed."
    },
    "geographicRelevance": "Focused directly on Darjeeling, West Bengal.",
    "editorialRelevance": "Very recent zero-sponsor release with strong audience engagement (431K views in 3 weeks).",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (auto), en (auto), hi (auto). Live subtitle quality not yet viewed.",
      "Auto-generated captions only; verify storytelling restraint, sound design, and exact train/estate locations before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "north-sikkim-lachung-gupta",
    "title": "Most Beautiful Villages of Sikkim | Lachung and Lachen | Gurudongmar Lake | Northeast India",
    "displayTitle": "Lachung, Lachen & North Sikkim",
    "description": "Journeys north through Lachung and Lachen to the high-altitude desert basin around Gurudongmar Lake in North Sikkim.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-05-02",
    "durationSeconds": 1715,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "sikkim"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=rvmEz9RiDZ8",
    "media": {
      "provider": "youtube",
      "videoId": "rvmEz9RiDZ8"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=rvmEz9RiDZ8"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DrvmEz9RiDZ8&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "sikkim-yumthang-valley-lachung-sikkim-49352813",
      "caption": "Yumthang Valley near Lachung, North Sikkim. Editorial photograph. Resized for the web."
    },
    "geographicRelevance": "Focuses on North Sikkim villages and alpine lakes; kept separate from the Gangtok guide.",
    "editorialRelevance": "Zero sponsor flag, authored English captions, and benchmark Himalayan landscape cinematography.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Verify North Sikkim-specific cover match, seasonal permit rules, and full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "gangtok-ronnie-barty",
    "title": "Gangtok - India’s Coolest Mountain Town?",
    "displayTitle": "Gangtok",
    "description": "Follows Ronnie & Barty from Tsuklakhang Monastery to the historic Netuk House as they explore Gangtok’s mountain urbanism and Sikkimese warmth.",
    "creator": "Ronnie & Barty",
    "publisher": "Ronnie & Barty",
    "publishedOn": "2026-04-18",
    "durationSeconds": 1426,
    "language": "English / Hindi (auto en captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "gangtok"
    ],
    "regions": [
      "sikkim"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=IUARESICDog",
    "media": {
      "provider": "youtube",
      "videoId": "IUARESICDog"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ronnie & Barty. Published on YouTube by Ronnie & Barty.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ronnie & Barty)",
          "url": "https://www.youtube.com/watch?v=IUARESICDog"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DIUARESICDog&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "sikkim-m-g-marg-gangtok-01-77565375",
      "caption": "M. G. Marg in Gangtok, Sikkim. Editorial photograph."
    },
    "geographicRelevance": "Dedicated directly to Gangtok, Sikkim.",
    "editorialRelevance": "April 2026 release from DZÖNGA’s secondary benchmark duo with zero sponsor flag and thoughtful cultural curiosity.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (auto). Live subtitle quality not yet viewed.",
      "Auto-generated English captions advertised; verify full viewing, music rights, and historic claims prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "dzongu-sikkim-ronnie-barty",
    "title": "Sikkim's Best kept Secret - Should we even post this?",
    "displayTitle": "Dzongu, Sikkim",
    "description": "Travels into the protected Lepcha reserve of Dzongu in North Sikkim during the winter Chalum Damroo orange festival.",
    "creator": "Ronnie & Barty",
    "publisher": "Ronnie & Barty",
    "publishedOn": "2026-02-21",
    "durationSeconds": 1395,
    "language": "English / Hindi (auto en captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "sikkim"
    ],
    "regionalChapters": [
      {
        "region": "sikkim",
        "chapter": "sk-dzongu-kangchenjunga"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=549rg13rOWo",
    "media": {
      "provider": "youtube",
      "videoId": "549rg13rOWo"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ronnie & Barty. Published on YouTube by Ronnie & Barty.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ronnie & Barty)",
          "url": "https://www.youtube.com/watch?v=549rg13rOWo"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D549rg13rOWo&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "sikkim-mt-kanchendzonga-as-seen-from-lingthem-village-in-dzongu-186783171",
      "caption": "Dzongu and Kangchenjunga landscape context, Sikkim."
    },
    "geographicRelevance": "Centred directly on Dzongu, Sikkim; matches the regional Dzongu chapter without assigning to Gangtok.",
    "editorialRelevance": "Deeply personal 2026 film from secondary benchmark creators with strong sense of place and community.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (auto). Live subtitle quality not yet viewed.",
      "Description includes a Musicbed referral link only. Verify Lepcha community framing, filming permits in the protected reserve, and full viewing."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "anini-arunachal-gupta",
    "title": "India’s Hidden Paradise: ANINI Village | Northeast India | Arunachal Pradesh",
    "displayTitle": "Anini, Dibang Valley",
    "description": "Journeys into Dibang Valley’s remote Anini region, exploring the waterfalls of Dri Valley and alpine meadows of Mathun Valley.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-10-02",
    "durationSeconds": 1634,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "arunachal-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "arunachal-pradesh",
        "chapter": "ap-river-valleys"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=-AACQ23_IX8",
    "media": {
      "provider": "youtube",
      "videoId": "-AACQ23_IX8"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=-AACQ23_IX8"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D-AACQ23_IX8&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "arunachal-pradesh-dibang-valley-anini-41591892",
      "caption": "Misty forested gorge and braided river across Dibang Valley near Anini, Arunachal Pradesh."
    },
    "geographicRelevance": "Focuses on Anini in eastern Arunachal Pradesh; kept distinct from western Tawang.",
    "editorialRelevance": "Zero sponsor flag, authored English captions, and high-craft Himalayan wilderness cinematography.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Confirm Anini-specific cover imagery prior to publication and verify full viewing and ILP notes."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "ziro-valley-arunachal-gupta",
    "title": "Unexplored Tribal Village of India in Arunachal Pradesh | Ziro Valley | Northeast India",
    "displayTitle": "Ziro Valley",
    "description": "Explores Apatani heritage and wet-rice valley life around Hong village in Arunachal Pradesh’s Ziro Valley.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2024-06-14",
    "durationSeconds": 1042,
    "language": "Hindi / English (manual en-IN and hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)",
        "Hindi (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "arunachal-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "arunachal-pradesh",
        "chapter": "ap-ziro-rice"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=qYMLlByo0_Y",
    "media": {
      "provider": "youtube",
      "videoId": "qYMLlByo0_Y"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=qYMLlByo0_Y"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DqYMLlByo0_Y&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "arunachal-pradesh-paddy-and-pisciculture-at-ziro-49268799",
      "caption": "Irrigated wet-rice paddy terraces across Ziro Valley, Arunachal Pradesh."
    },
    "geographicRelevance": "Dedicated directly to Ziro Valley, Arunachal Pradesh; matches the Ziro paddy chapter cleanly.",
    "editorialRelevance": "Zero sponsor flag, bilingual authored captions, and strong human connection to landscape.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Review respectful representation of Apatani elders and traditional nose plugs alongside full viewing prior to clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "tawang-arunachal-gupta",
    "title": "India’s Most Beautiful Buddhist Town: Tawang | Arunachal Pradesh | Northeast India",
    "displayTitle": "Tawang",
    "description": "Follows the high-altitude route over Sela Pass into Tawang, visiting Nuranang Falls, Bum La Pass, and the historic monastery precinct.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-11-07",
    "durationSeconds": 1488,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "tawang"
    ],
    "regions": [
      "arunachal-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "arunachal-pradesh",
        "chapter": "ap-tawang-monastery"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=V7LafUv-yBo",
    "media": {
      "provider": "youtube",
      "videoId": "V7LafUv-yBo"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=V7LafUv-yBo"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DV7LafUv-yBo&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "arunachal-pradesh-tawang-landscape-as-seen-sela-pass-tawang-dist-arunachal-pradesh-142884524",
      "caption": "Tawang Monastery perched above Himalayan slopes, Arunachal Pradesh."
    },
    "geographicRelevance": "Directly matches DZÖNGA’s Tawang guide and regional monastery chapter.",
    "editorialRelevance": "Flagship visual essay on western Arunachal Pradesh with authored English captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Odoo sponsorship link disclosed at top of description; review commercial segment and border-area permit claims before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "dzukou-nagaland-gupta",
    "title": "Nagaland: India's Most Surprising State | Dzukou Valley | Beautiful Villages | Northeast India",
    "displayTitle": "Dzükou Valley, Nagaland",
    "description": "Travels from the green village of Khonoma into the rolling emerald ridges of Dzukou Valley in Nagaland.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-07-17",
    "durationSeconds": 1535,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "nagaland"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=winzzRq7Yg4",
    "media": {
      "provider": "youtube",
      "videoId": "winzzRq7Yg4"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=winzzRq7Yg4"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DwinzzRq7Yg4&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "nagaland-kohima-breathtaking-beauty-of-dzukou-valley-in-manipur-nagaland-border-edit-167262514",
      "caption": "Highland ridges and village landscapes of Nagaland."
    },
    "geographicRelevance": "Focuses on Khonoma and Dzukou Valley in Nagaland; kept regional rather than assigned strictly to Kohima town.",
    "editorialRelevance": "High-craft 2025 visual storytelling with authored English captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Odoo event sponsorship link appears in description; review commercial segment and community framing during owner screening."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "loktak-lake-manipur-gupta",
    "title": "Secret Floating Village in Northeast India | Loktak Lake | Manipur",
    "displayTitle": "Loktak Lake",
    "description": "Spends time with families living on the floating phumdi biomass islands of Loktak Lake in Manipur.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-08-21",
    "durationSeconds": 975,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "loktak-lake"
    ],
    "regions": [
      "manipur"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=FF5xSgnPjuY",
    "media": {
      "provider": "youtube",
      "videoId": "FF5xSgnPjuY"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=FF5xSgnPjuY"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DFF5xSgnPjuY&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "manipur-loktak-lake-floating-biomasses-phumdi-or-phumthi-or-phum-in-classical-meitei-languag-150952738",
      "caption": "Floating phumdi islands across Loktak Lake, Manipur."
    },
    "geographicRelevance": "Dedicated directly to Loktak Lake, Manipur.",
    "editorialRelevance": "Compact 16-minute 2025 film with authored English captions and compelling human geography.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Odoo sponsorship link appears in description; verify residents’ voices, fragile wetland framing, and current access advisories before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "mizoram-aizawl-gupta",
    "title": "India’s Most Peaceful State | Mizoram | Northeast India",
    "displayTitle": "Aizawl & Mizoram",
    "description": "A December 2026 portrait tracing Aizawl’s quiet hillside streets, civic culture, and sunrise ridges above Reiek village.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2026-12-05",
    "durationSeconds": 1334,
    "language": "Hindi / English (manual en-IN and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "aizawl"
    ],
    "regions": [
      "mizoram"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=jw2V_8y9ZGo",
    "media": {
      "provider": "youtube",
      "videoId": "jw2V_8y9ZGo"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=jw2V_8y9ZGo"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Djw2V_8y9ZGo&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "mizoram-aizawl-city-in-2023-145639112",
      "caption": "Buildings along the ridges of Aizawl, Mizoram. Editorial photograph."
    },
    "geographicRelevance": "Directly features Aizawl and Reiek in Mizoram.",
    "editorialRelevance": "Brand-new 2026 flagship release by primary benchmark filmmaker with authored English captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Description includes an Epidemic Sound referral link only. Verify full viewing, music rights, and exact Reiek/Aizawl credits."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "munnar-kolukkumalai-gupta",
    "title": "Kerala’s Most Beautiful Place Munnar | South India | Kolukkumalai | Suryanelli Village",
    "displayTitle": "Munnar & Kolukkumalai",
    "description": "Climbs through Munnar, Suryanelli village, and the high-elevation tea estates of Kolukkumalai in Kerala’s Western Ghats.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2024-09-06",
    "durationSeconds": 1021,
    "language": "Hindi / English (manual en, en-IN, ml, ta captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (advertised track; unreviewed)",
        "English (India) (advertised track; unreviewed)",
        "Malayalam (advertised track; unreviewed)",
        "Tamil (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "kerala"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=ti39UJYgc5s",
    "media": {
      "provider": "youtube",
      "videoId": "ti39UJYgc5s"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=ti39UJYgc5s"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dti39UJYgc5s&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "kerala-tea-hills-kolukkumalai-munnar-193947518",
      "caption": "Rolling tea hills at sunrise near Kolukkumalai and Munnar, Kerala."
    },
    "geographicRelevance": "Centred on Munnar and Kolukkumalai in Idukki district; kept separate from the Alleppey backwaters guide.",
    "editorialRelevance": "Zero sponsor-flag hit with four authored caption tracks including Malayalam and Tamil.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (manual), en-IN (manual), hi (auto), ml (manual), ta (manual). Live subtitle quality not yet viewed.",
      "Description includes a Duolingo promo link and preset link; check in-video ad read and replace cover with Munnar-specific photograph if published."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "alleppey-backwaters-tank-n-trails",
    "title": "ALLEPPEY  | A Cinematic Travel Film (4K)",
    "displayTitle": "Alleppey Backwaters",
    "description": "A quiet 7-minute September 2026 portrait drifting through Alappuzha’s narrow canals alongside local boatman Babudaas.",
    "creator": "Tank N Trails",
    "publisher": "Tank N Trails",
    "publishedOn": "2026-09-04",
    "durationSeconds": 425,
    "language": "Malayalam / visual (auto bn, en-US, hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)",
        "English (US) (auto-generated; unreviewed)",
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "alleppey"
    ],
    "regions": [
      "kerala"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=Vak3VCLfenI",
    "media": {
      "provider": "youtube",
      "videoId": "Vak3VCLfenI"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Tank N Trails. Published on YouTube by Tank N Trails.",
      "evidence": [
        {
          "label": "Official YouTube upload (Tank N Trails)",
          "url": "https://www.youtube.com/watch?v=Vak3VCLfenI"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DVak3VCLfenI&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "kerala-alleppey-alleppey-boat-houses-90449257",
      "caption": "Palm-lined backwater canals of Alleppey (Alappuzha), Kerala."
    },
    "geographicRelevance": "Dedicated directly to Alleppey (Alappuzha) backwaters, Kerala.",
    "editorialRelevance": "Clean zero-sponsor short travel film grounded in a named local boatman and unhurried water rhythm.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (auto), en-US (auto), hi (auto). Live subtitle quality not yet viewed.",
      "Auto-generated captions only; verify spoken audio, contact-number framing in description, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "araku-valley-nomad-saikat",
    "title": "Araku Valley Is NOT What You Think! | Andhra Pradesh's Hidden Paradise",
    "displayTitle": "Araku Valley",
    "description": "Follows the rail climb from Visakhapatnam through the Eastern Ghats to Araku Valley’s coffee hills, Borra Caves, and Katiki Waterfalls.",
    "creator": "Nomad Saikat",
    "publisher": "Nomad Saikat",
    "publishedOn": "2026-09-04",
    "durationSeconds": 1359,
    "language": "Bengali (only auto bn captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "araku-valley"
    ],
    "regions": [
      "andhra-pradesh"
    ],
    "regionalChapters": [
      {
        "region": "andhra-pradesh",
        "chapter": "eastern-ghats-coffee"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=vo4N9OHhE0c",
    "media": {
      "provider": "youtube",
      "videoId": "vo4N9OHhE0c"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Nomad Saikat. Published on YouTube by Nomad Saikat.",
      "evidence": [
        {
          "label": "Official YouTube upload (Nomad Saikat)",
          "url": "https://www.youtube.com/watch?v=vo4N9OHhE0c"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dvo4N9OHhE0c&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "andhra-pradesh-araku-valley-araku-valley-coffee-plantations-in-ananthagiri-hills-in-andhra-pradesh-0-147183739",
      "caption": "Shade-grown coffee plantations in Araku Valley, Andhra Pradesh."
    },
    "geographicRelevance": "Directly covers Araku Valley, Borra Caves, and Katiki Waterfall.",
    "editorialRelevance": "Recent September 2026 zero-sponsor travel journey matching DZÖNGA’s Araku guide.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (auto). Live subtitle quality not yet viewed.",
      "Only Bengali auto-captions advertised; verify English accessibility, vlog vs cinematic pacing, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "pondicherry-siddhartha-joshi",
    "title": "I Explored Pondicherry for a Week and Discovered its Hidden History | Pondicherry Tourist Places",
    "displayTitle": "Puducherry",
    "description": "Spends a full week tracing Puducherry’s contrasting French Quarter boulevards, Tamil neighbourhoods, markets, and layered coastal history.",
    "creator": "Siddhartha Joshi",
    "publisher": "Siddhartha Joshi",
    "publishedOn": "2025-08-20",
    "durationSeconds": 1787,
    "language": "English / Hindi (14 manual caption tracks incl. en-IN, fr, ta advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (advertised track; unreviewed)",
        "Chinese (advertised track; unreviewed)",
        "English (India) (advertised track; unreviewed)",
        "French (advertised track; unreviewed)",
        "German (advertised track; unreviewed)",
        "Italian (advertised track; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "puducherry"
    ],
    "regions": [
      "puducherry"
    ],
    "regionalChapters": [
      {
        "region": "puducherry",
        "chapter": "puducherry-two-ages-of-port"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=hYuLoYRERo0",
    "media": {
      "provider": "youtube",
      "videoId": "hYuLoYRERo0"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Siddhartha Joshi. Published on YouTube by Siddhartha Joshi.",
      "evidence": [
        {
          "label": "Official YouTube upload (Siddhartha Joshi)",
          "url": "https://www.youtube.com/watch?v=hYuLoYRERo0"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DhYuLoYRERo0&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "puducherry-french-quarter-in-pondicherry-1-36804239394-69739888",
      "caption": "Franco-Tamil streetscape in Puducherry."
    },
    "geographicRelevance": "Dedicated directly to Puducherry town heritage and coastal life.",
    "editorialRelevance": "Extraordinary multilingual authored caption coverage (14 tracks) and thoughtful unhurried storytelling.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (manual), zh (manual), en-IN (manual), fr (manual), de (manual), hi (auto), it (manual), kn (manual), ms (manual), ml (manual), pt (manual), ru (manual), si (manual), es (manual), ta (manual). Live subtitle quality not yet viewed.",
      "Sponsor/affiliate wording detected in YouTube description; verify commercial disclosure, runtime (29:47), and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "havelock-neil-nishant-parmar",
    "title": "India’s Most Beautiful Islands : Havelock & Neil | Life in Andaman and Nicobar | Nishant Parmar",
    "displayTitle": "Havelock & Neil Islands",
    "description": "A 25-minute island travel film exploring turquoise lagoons, coastal roads, and daily island life across Havelock (Swaraj Dweep) and Neil Island.",
    "creator": "Nishant Parmar",
    "publisher": "Nishant Parmar",
    "publishedOn": "2025-12-02",
    "durationSeconds": 1534,
    "language": "Hindi (auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "havelock-island"
    ],
    "regions": [
      "andaman-and-nicobar-islands"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=-YaRRFrXW9M",
    "media": {
      "provider": "youtube",
      "videoId": "-YaRRFrXW9M"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Nishant Parmar. Published on YouTube by Nishant Parmar.",
      "evidence": [
        {
          "label": "Official YouTube upload (Nishant Parmar)",
          "url": "https://www.youtube.com/watch?v=-YaRRFrXW9M"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D-YaRRFrXW9M&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "andaman-and-nicobar-islands-havelock-island-havelock-island-radhanagar-beach-before-sunset-andaman-islands-102119668",
      "caption": "Rainforest headland and coral beach at Havelock Island (Swaraj Dweep)."
    },
    "geographicRelevance": "Directly filmed on Havelock (Swaraj Dweep) and Neil Island (Shaheed Dweep), Andaman and Nicobar Islands.",
    "editorialRelevance": "Strong visual polish and massive audience engagement (8.85M views) capturing tropical island atmosphere.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live subtitle quality not yet viewed.",
      "Description promotes Etripto.in tour packages; auto-generated Hindi captions only. Owner must verify commercial neutrality and English accessibility."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "lakshadweep-islands-gupta",
    "title": "Most Beautiful Islands of India: Lakshadweep | Agatti, Bangaram and Kavaratti Island",
    "displayTitle": "Lakshadweep Atolls",
    "description": "A December 2025 cinematic journey across the lagoons, reefs, and island communities of Agatti, Bangaram, and Kavaratti in Lakshadweep.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2025-12-24",
    "durationSeconds": 1781,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; verify spoken audio)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "agatti-island"
    ],
    "regions": [
      "lakshadweep"
    ],
    "regionalChapters": [
      {
        "region": "lakshadweep",
        "chapter": "ld-kalpeni-lagoons"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=uOmA_ZRkyvY",
    "media": {
      "provider": "youtube",
      "videoId": "uOmA_ZRkyvY"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=uOmA_ZRkyvY"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DuOmA_ZRkyvY&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "lakshadweep-agatti-island-bangaram-island-lakshadweep-20160325-dsc1780-60464005",
      "caption": "Coral sand lagoon and palms at Agatti Island, Lakshadweep."
    },
    "geographicRelevance": "Directly features Agatti Island, Bangaram, and Kavaratti in Lakshadweep.",
    "editorialRelevance": "Flagship Kanishk Gupta island film (11.7M views) with authored English captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (auto). Live subtitle quality not yet viewed.",
      "Description includes a TripUntold WhatsApp booking link; verify commercial framing, permit accuracy, and full viewing before clearance."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "unfolding-chandni-chowk-morab",
    "title": "Unfolding Chandni Chowk | Documentary | Morab Productions | #puranidilli #chandnichowk #documentary",
    "displayTitle": "Unfolding Chandni Chowk",
    "description": "An 11-minute journey through the lanes, stories, kitchens, and everyday rhythm of Chandni Chowk in Old Delhi.",
    "creator": "Morab Productions",
    "publisher": "Morab Productions",
    "publishedOn": "2024-02-13",
    "durationSeconds": 695,
    "language": "Hindi (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "old-delhi"
    ],
    "regions": [
      "delhi"
    ],
    "regionalChapters": [
      {
        "region": "delhi",
        "chapter": "shahjahanabad-kitchens-and-urban-travel"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=f5_CTlU9O10",
    "media": {
      "provider": "youtube",
      "videoId": "f5_CTlU9O10"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Morab Productions. Published on YouTube by Morab Productions.",
      "evidence": [
        {
          "label": "Official YouTube upload (Morab Productions)",
          "url": "https://www.youtube.com/watch?v=f5_CTlU9O10"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Df5_CTlU9O10&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "delhi-old-delhi-20191203-jama-masjid-delhi-0707-6468-dxo-86924108",
      "caption": "Historic streetscape and Jama Masjid heritage of Old Delhi."
    },
    "geographicRelevance": "Focused directly on Chandni Chowk and Shahjahanabad in Old Delhi.",
    "editorialRelevance": "Independent production with compact runtime, zero sponsor flag, and strong human focus.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Metadata lists Hindi auto-generated captions only; live audio and subtitle accuracy remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "amritsar-streets-shubham-dave",
    "title": "STREETS OF AMRITSAR | CINEMATIC TRAVEL FILM | SHOT ON CANON | 2024",
    "displayTitle": "Streets of Amritsar",
    "description": "A spontaneous 4-minute cinematic city portrait tracing Amritsar’s bustling bazaars, kulcha stalls, and the calm around the Golden Temple.",
    "creator": "Shubham Dave",
    "publisher": "Shubham Dave",
    "publishedOn": "2025-02-17",
    "durationSeconds": 265,
    "language": "Hindi / ambient (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "amritsar"
    ],
    "regions": [
      "punjab"
    ],
    "regionalChapters": [
      {
        "region": "punjab",
        "chapter": "gobindgarh-bhangi-and-sikh-history"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=eaxHDvEw24Y",
    "media": {
      "provider": "youtube",
      "videoId": "eaxHDvEw24Y"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Shubham Dave. Published on YouTube by Shubham Dave.",
      "evidence": [
        {
          "label": "Official YouTube upload (Shubham Dave)",
          "url": "https://www.youtube.com/watch?v=eaxHDvEw24Y"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DeaxHDvEw24Y&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "punjab-amritsar-golden-temple-amritsar-india-123532267",
      "caption": "Golden Temple precinct reflected in the Amrit Sarovar, Amritsar, Punjab."
    },
    "geographicRelevance": "Dedicated directly to Amritsar, Punjab.",
    "editorialRelevance": "Independent zero-sponsor travel short with strong street atmosphere and pacing.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Short runtime (4:25) and Hindi auto-generated captions only; live audio and footage remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "morni-hills-ishaan-babbar",
    "title": "Morni Hills : India's Hidden Paradise Hill Station",
    "displayTitle": "Morni Hills",
    "description": "Explores Haryana’s only hill station in the Shivalik foothills, winding past ridges, villages, Tikkar Taal, and Morni Fort.",
    "creator": "Ishaan Babbar",
    "publisher": "Ishaan Babbar",
    "publishedOn": "2025-07-27",
    "durationSeconds": 1656,
    "language": "Hindi (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "haryana"
    ],
    "regionalChapters": [
      {
        "region": "haryana",
        "chapter": "morni-shivalik-hills-and-tikkar-taal"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=OvvwD42hKD0",
    "media": {
      "provider": "youtube",
      "videoId": "OvvwD42hKD0"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Ishaan Babbar. Published on YouTube by Ishaan Babbar.",
      "evidence": [
        {
          "label": "Official YouTube upload (Ishaan Babbar)",
          "url": "https://www.youtube.com/watch?v=OvvwD42hKD0"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DOvvwD42hKD0&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "haryana-morni-hills-and-tikkar-taal-haryana-india-8-44176267",
      "caption": "Forested Shivalik slopes across Morni Hills, Haryana."
    },
    "geographicRelevance": "Matches Haryana’s Morni Hills chapter directly; kept regional rather than assigned to Kurukshetra.",
    "editorialRelevance": "Genuine zero-sponsor regional travel journey replacing sparse yatra/coaching search results.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Metadata lists Hindi auto-generated captions only; live footage and pacing remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "daman-coastal-view2wow",
    "title": "DAMAN, INDIA 🇮🇳 | Cinematic Travel Film | Beaches, Forts,Coastal Beauty #Daman #damantourism #india",
    "displayTitle": "Coastal Daman",
    "description": "A 6-minute September 2026 coastal travel film gliding across Jampore and Devka shores, palm-lined lanes, and the Portuguese-era forts of Moti and Nani Daman.",
    "creator": "VIEW2WOW",
    "publisher": "VIEW2WOW",
    "publishedOn": "2026-09-22",
    "durationSeconds": 372,
    "language": "Hindi / visual (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "dadra-and-nagar-haveli-and-daman-and-diu"
    ],
    "regionalChapters": [
      {
        "region": "dadra-and-nagar-haveli-and-daman-and-diu",
        "chapter": "daman-moti-fort"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=LhcXyttVlpo",
    "media": {
      "provider": "youtube",
      "videoId": "LhcXyttVlpo"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by VIEW2WOW. Published on YouTube by VIEW2WOW.",
      "evidence": [
        {
          "label": "Official YouTube upload (VIEW2WOW)",
          "url": "https://www.youtube.com/watch?v=LhcXyttVlpo"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DLhcXyttVlpo&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "dadra-and-nagar-haveli-and-daman-and-diu-moti-daman-fort-wall-daman-lighthouse-and-damanganga-mouth-to-arabian-se-109974159",
      "caption": "Fortified sandstone gateway and coastal bastions at Moti Daman."
    },
    "geographicRelevance": "Covers Daman coastline and forts; kept separate from the Diu guide.",
    "editorialRelevance": "Clean zero-sponsor 2026 short matching DNH & DD’s coastal heritage.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Metadata lists Hindi auto-generated captions only; verify narrative depth vs montage on live viewing."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "naida-caves-diu-globet-miles",
    "title": "India’s Underground Cave City | The Hidden Mystery of Naida Caves",
    "displayTitle": "Naida Caves, Diu",
    "description": "Explores the sunlit sandstone chambers and narrow rock passages of Naida Caves beside the historic sea walls of Diu Fort.",
    "creator": "Globet Miles",
    "publisher": "Globet Miles",
    "publishedOn": "2026-07-26",
    "durationSeconds": 290,
    "language": "Hindi (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "diu"
    ],
    "regions": [
      "dadra-and-nagar-haveli-and-daman-and-diu"
    ],
    "regionalChapters": [
      {
        "region": "dadra-and-nagar-haveli-and-daman-and-diu",
        "chapter": "diu-sea-fort"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=b70jpOzJ_7U",
    "media": {
      "provider": "youtube",
      "videoId": "b70jpOzJ_7U"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Globet Miles. Published on YouTube by Globet Miles.",
      "evidence": [
        {
          "label": "Official YouTube upload (Globet Miles)",
          "url": "https://www.youtube.com/watch?v=b70jpOzJ_7U"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Db70jpOzJ_7U&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "dadra-and-nagar-haveli-and-daman-and-diu-diu-naida-caves-l-diu-60529821",
      "caption": "Sculpted limestone openings inside Naida Caves near Diu Fort."
    },
    "geographicRelevance": "Directly filmed at Naida Caves in Diu.",
    "editorialRelevance": "Compact July 2026 zero-sponsor travel short matching DZÖNGA’s Diu destination guide.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Metadata lists Hindi auto-generated captions only; live footage and historical claims remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "chilika-lake-explorers-edge",
    "title": "CHILIKA LAKE - The Largest Lake of India | Kalijai Island | Asia's Largest Coastal Lagoon | Odisha",
    "displayTitle": "Chilika Lake",
    "description": "A 13-minute February 2026 journey crossing Asia’s largest brackish coastal lagoon toward Kalijai Island in Odisha.",
    "creator": "Explorers Edge",
    "publisher": "Explorers Edge",
    "publishedOn": "2026-02-13",
    "durationSeconds": 783,
    "language": "Hindi (auto-generated metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [],
    "regions": [
      "odisha"
    ],
    "regionalChapters": [
      {
        "region": "odisha",
        "chapter": "odisha-chilika-lagoon"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=_U5xvEALSv0",
    "media": {
      "provider": "youtube",
      "videoId": "_U5xvEALSv0"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Explorers Edge. Published on YouTube by Explorers Edge.",
      "evidence": [
        {
          "label": "Official YouTube upload (Explorers Edge)",
          "url": "https://www.youtube.com/watch?v=_U5xvEALSv0"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D_U5xvEALSv0&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "odisha-boating-on-chilka-lake-odisha-18114379",
      "caption": "Open brackish lagoon waters and horizon across Chilika Lake, Odisha."
    },
    "geographicRelevance": "Matches Odisha’s Chilika lagoon chapter directly; kept separate from the Konark destination guide.",
    "editorialRelevance": "Strong 2026 audience resonance (815K views), ideal 13-minute runtime, and zero sponsor flag.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (auto). Live footage and subtitle accuracy unviewed.",
      "Metadata lists Hindi auto-generated captions only; live footage and sound design remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "montang-valley-jaan-kemprai",
    "title": "Montang Valley || A Scenic Ride to Tranquil Beauty in Tripura",
    "displayTitle": "Montang Valley, Tripura",
    "description": "A scenic 16-minute ride across Tripura’s misty forested hills into quiet Montang Valley by Northeast filmmaker Jaan Kemprai.",
    "creator": "Jaan Kemprai (Daoling Films)",
    "publisher": "JAAN KEMPRAI (DAOLING FILMS)",
    "publishedOn": "2023-12-31",
    "durationSeconds": 962,
    "language": "English / Hindi / Bengali (auto-generated metadata tracks; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)",
        "English (US) (auto-generated; unreviewed)",
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "tripura"
    ],
    "regionalChapters": [
      {
        "region": "tripura",
        "chapter": "tr-state-and-landscape"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=MGjsuQSZhIA",
    "media": {
      "provider": "youtube",
      "videoId": "MGjsuQSZhIA"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Jaan Kemprai (Daoling Films). Published on YouTube by JAAN KEMPRAI (DAOLING FILMS).",
      "evidence": [
        {
          "label": "Official YouTube upload (JAAN KEMPRAI (DAOLING FILMS))",
          "url": "https://www.youtube.com/watch?v=MGjsuQSZhIA"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DMGjsuQSZhIA&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "tripura-agartala-neer-mahal-the-water-palace-of-tripura-06-177638413",
      "caption": "Waterside palace and lakescape context at Neermahal, Tripura."
    },
    "geographicRelevance": "Set in Tripura’s highland valley; kept regional rather than assigned to Agartala.",
    "editorialRelevance": "Independent Northeast filmmaker (Daoling Films) with zero sponsor flag and trilingual metadata tracks.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (auto), en-US (auto), hi (auto). Live footage and subtitle accuracy unviewed.",
      "Auto-generated metadata captions only; live footage and Montang-specific cover photography remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "gokarna-honnavar-aniruddha-patil",
    "title": "We Explored the Hidden Beauty of Gokarna and Honnavar",
    "displayTitle": "Gokarna & Honnavar",
    "description": "A 23-minute coastal journey tracing Gokarna’s quiet beaches, mangroves, backwaters, and hidden viewpoints around Honnavar in Karnataka.",
    "creator": "Aniruddha Patil",
    "publisher": "Aniruddha Patil",
    "publishedOn": "2025-01-24",
    "durationSeconds": 1425,
    "language": "Hindi / English (manual en and hi metadata tracks advertised; unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (advertised track; unreviewed)",
        "Hindi (advertised track; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [],
    "regions": [
      "karnataka"
    ],
    "regionalChapters": [
      {
        "region": "karnataka",
        "chapter": "karnataka-across-the-ghats"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=Sifza4FcYjM",
    "media": {
      "provider": "youtube",
      "videoId": "Sifza4FcYjM"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Aniruddha Patil. Published on YouTube by Aniruddha Patil.",
      "evidence": [
        {
          "label": "Official YouTube upload (Aniruddha Patil)",
          "url": "https://www.youtube.com/watch?v=Sifza4FcYjM"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DSifza4FcYjM&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "karnataka-om-beach-gokarna-karnataka-2023-01-07-1-127697829",
      "caption": "Om Beach, Gokarna, coastal Karnataka. Editorial photograph. Resized for the web."
    },
    "geographicRelevance": "Explores coastal Uttara Kannada (Gokarna & Honnavar); kept separate from the Hampi destination guide.",
    "editorialRelevance": "High audience resonance (2.38M views) with authored English and Hindi captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (manual), hi (manual), hi (auto). Live footage and subtitle accuracy unviewed.",
      "Sponsor/affiliate wording detected in YouTube description; live ad segment and caption accuracy remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "dhanushkodi-mallu-drone-traveller",
    "title": "ധനുഷ്‌കോടി എന്ന പ്രേത നഗരം | The Real Life of Dhanushkodi!!",
    "displayTitle": "Dhanushkodi",
    "description": "A 14-minute January 2025 coastal story exploring history, cyclone memory, and everyday life on the sandbar tip of Dhanushkodi near Rameswaram.",
    "creator": "Mallu Drone Traveller",
    "publisher": "Mallu Drone Traveller",
    "publishedOn": "2025-01-07",
    "durationSeconds": 847,
    "language": "Malayalam / English (manual en metadata track advertised; unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [],
    "regions": [
      "tamil-nadu"
    ],
    "regionalChapters": [
      {
        "region": "tamil-nadu",
        "chapter": "mangroves-and-marine-habitats"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=Uh9251Hu96o",
    "media": {
      "provider": "youtube",
      "videoId": "Uh9251Hu96o"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Mallu Drone Traveller. Published on YouTube by Mallu Drone Traveller.",
      "evidence": [
        {
          "label": "Official YouTube upload (Mallu Drone Traveller)",
          "url": "https://www.youtube.com/watch?v=Uh9251Hu96o"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DUh9251Hu96o&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "tamil-nadu-dhanushkodi-beach-1-162927687",
      "caption": "The rocky seafront at Dhanushkodi, Tamil Nadu. Editorial photograph. Resized for the web."
    },
    "geographicRelevance": "Set at Dhanushkodi, Tamil Nadu; kept separate from the Madurai destination guide.",
    "editorialRelevance": "Strong 763K-view independent film with authored English captions and zero sponsor flag.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (manual). Live footage and subtitle accuracy unviewed.",
      "Verify Malayalam/English audio balance and historical accuracy on live viewing."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "charminar-food-walk-kunal-vijayakar",
    "title": "Charminar Food Walk | Hyderabad | Pathar Ka Gosht | Seekh Kebab | Haleem | Kunal Vijayakar",
    "displayTitle": "Charminar Food Walk",
    "description": "A lively 19-minute Ramadan evening walk through Hyderabad’s Old City around Charminar, exploring pathar ka gosht, seekh kebab, and haleem traditions.",
    "creator": "Kunal Vijayakar (Khaane Mein Kya Hai)",
    "publisher": "Khaane Mein Kya Hai",
    "publishedOn": "2024-04-06",
    "durationSeconds": 1167,
    "language": "English / Hindi (auto-generated en metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "food",
    "destinations": [
      "hyderabad"
    ],
    "regions": [
      "telangana"
    ],
    "regionalChapters": [
      {
        "region": "telangana",
        "chapter": "hyderabad-street-and-table"
      }
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=dEF3BcK4mw8",
    "media": {
      "provider": "youtube",
      "videoId": "dEF3BcK4mw8"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kunal Vijayakar (Khaane Mein Kya Hai). Published on YouTube by Khaane Mein Kya Hai.",
      "evidence": [
        {
          "label": "Official YouTube upload (Khaane Mein Kya Hai)",
          "url": "https://www.youtube.com/watch?v=dEF3BcK4mw8"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdEF3BcK4mw8&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "telangana-hyderabad-charminar-at-sunset-21814592",
      "caption": "Charminar at sunset overlooking Hyderabad’s Old City streets."
    },
    "geographicRelevance": "Dedicated directly to Hyderabad’s Charminar quarter, Telangana.",
    "editorialRelevance": "High-craft culinary-travel journey (2.06M views) with zero sponsor flag matching the Hyderabad street-and-table chapter.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (auto). Live footage and subtitle accuracy unviewed.",
      "Auto-generated English captions only; live audio and footage remain unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    },
    "status": "published",
    "availability": "available"
  },
  {
    "id": "jaipur-pink-city-amazing-places",
    "title": "Jaipur, Rajasthan, India  [Amazing Places 4K]",
    "displayTitle": "Jaipur",
    "description": "Surveys Jaipur’s walled Pink City, Amer Fort, Hawa Mahal, City Palace, and Jantar Mantar in 4K.",
    "creator": "Amazing Places on Our Planet",
    "publisher": "Amazing Places on Our Planet",
    "publishedOn": "2018-07-06",
    "durationSeconds": 522,
    "language": "Visual / ambient (no caption tracks advertised; audio unreviewed)",
    "captions": {
      "status": "absent",
      "languages": []
    },
    "category": "heritage",
    "destinations": [
      "jaipur"
    ],
    "regions": [
      "rajasthan"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=sWMnfd4Cras",
    "media": {
      "provider": "youtube",
      "videoId": "sWMnfd4Cras"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Amazing Places on Our Planet. Published on YouTube by Amazing Places on Our Planet.",
      "evidence": [
        {
          "label": "Official YouTube upload (Amazing Places on Our Planet)",
          "url": "https://www.youtube.com/watch?v=sWMnfd4Cras"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DsWMnfd4Cras&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "rajasthan-jaipur-water-palace-jaipur-62587209",
      "caption": "Jal Mahal rising above calm waters of Man Sagar Lake in Jaipur."
    },
    "geographicRelevance": "Dedicated directly to Jaipur landmarks including Amer Fort, Hawa Mahal, City Palace, and Jantar Mantar.",
    "editorialRelevance": "High-craft 4K architectural showcase with 2.7M+ views and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: none advertised. Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "hampi-forgotten-kingdom-alemari",
    "title": "Hampi: The Forgotten Kingdom of Karnataka",
    "displayTitle": "Hampi — The Forgotten Kingdom",
    "description": "Explores the boulder-strewn Vijayanagara capital, temples, megalithic dolmens, and rural valley around Hampi.",
    "creator": "Alemari Ganesha",
    "publisher": "Alemari Ganesha",
    "publishedOn": "2025-07-31",
    "durationSeconds": 1825,
    "language": "Kannada (manual kn caption track advertised; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Kannada (advertised track; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "hampi"
    ],
    "regions": [
      "karnataka"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=pbXTCmslqBM",
    "media": {
      "provider": "youtube",
      "videoId": "pbXTCmslqBM"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Alemari Ganesha. Published on YouTube by Alemari Ganesha.",
      "evidence": [
        {
          "label": "Official YouTube upload (Alemari Ganesha)",
          "url": "https://www.youtube.com/watch?v=pbXTCmslqBM"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DpbXTCmslqBM&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "karnataka-hampi-hampi-hemakuta-hill-virupaksha-temple-130632953",
      "caption": "Carved pavilion on Hemakuta Hill framing Virupaksha Temple in Hampi."
    },
    "geographicRelevance": "Dedicated directly to Hampi and the surrounding Vijayanagara heritage landscape.",
    "editorialRelevance": "Recent 2025 feature-length exploration (30:25, 925K views) with authored Kannada captions and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: kn (manual), kn (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "kaziranga-golden-tiger-wildline",
    "title": "Kaziranga National Park – The Land of Rarest Golden Tiger 4K",
    "displayTitle": "Kaziranga National Park",
    "description": "Follows wildlife cinema across Kaziranga National Park’s floodplain grasslands and rare golden tiger habitat.",
    "creator": "WILDLINE FILMS",
    "publisher": "WILDLINE FILMS",
    "publishedOn": "2025-04-27",
    "durationSeconds": 576,
    "language": "English (auto-generated en metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (auto-generated; unreviewed)"
      ]
    },
    "category": "wildlife",
    "destinations": [
      "kaziranga"
    ],
    "regions": [
      "assam"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=hwIAFdVoP98",
    "media": {
      "provider": "youtube",
      "videoId": "hwIAFdVoP98"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by WILDLINE FILMS. Published on YouTube by WILDLINE FILMS.",
      "evidence": [
        {
          "label": "Official YouTube upload (WILDLINE FILMS)",
          "url": "https://www.youtube.com/watch?v=hwIAFdVoP98"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DhwIAFdVoP98&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561",
      "caption": "Greater Indian one-horned rhinoceros in Kaziranga National Park wetlands."
    },
    "geographicRelevance": "Filmed inside Kaziranga National Park, Assam.",
    "editorialRelevance": "Focused 2025 4K wildlife cinematography (9:36) with English auto captions.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en (asr). Live footage and subtitle accuracy unviewed.",
      "Commercial/affiliate keyword signal detected in description metadata; live ad or promo content remains unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "bodh-gaya-mahabodhi-amazing-places",
    "title": "Mahabodhi Temple at Bodh Gaya, India: The Site of Buddha's Enlightenment  [Amazing Places 4K]",
    "displayTitle": "Mahabodhi at Bodh Gaya",
    "description": "Quiet 4K visual portrait of the UNESCO-listed Mahabodhi Temple complex and Bodhi Tree grounds in Bodh Gaya.",
    "creator": "Amazing Places on Our Planet",
    "publisher": "Amazing Places on Our Planet",
    "publishedOn": "2024-06-07",
    "durationSeconds": 411,
    "language": "Visual / ambient (no caption tracks advertised; audio unreviewed)",
    "captions": {
      "status": "absent",
      "languages": []
    },
    "category": "heritage",
    "destinations": [
      "bodh-gaya"
    ],
    "regions": [
      "bihar"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=pREjiyeDZl8",
    "media": {
      "provider": "youtube",
      "videoId": "pREjiyeDZl8"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Amazing Places on Our Planet. Published on YouTube by Amazing Places on Our Planet.",
      "evidence": [
        {
          "label": "Official YouTube upload (Amazing Places on Our Planet)",
          "url": "https://www.youtube.com/watch?v=pREjiyeDZl8"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DpREjiyeDZl8&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "bihar-bodh-gaya-mahabodhi-temple-complex-bodhgaya-23-138059160",
      "caption": "Mahabodhi Temple spire rising above tranquil lawns in Bodh Gaya."
    },
    "geographicRelevance": "Dedicated directly to Mahabodhi Temple at Bodh Gaya, Bihar.",
    "editorialRelevance": "2024 4K release (6:51, 108K views) with serene visual pacing and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: none advertised. Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "chitrakote-falls-bastar-go-uttam",
    "title": "Chitrakote Waterfall - Niagara Fall Of India 🇮🇳 | Chhattisgarh |",
    "displayTitle": "Chitrakote Falls",
    "description": "Captures the Indravati River plunging across the wide horseshoe rim of Chitrakote Falls near Jagdalpur.",
    "creator": "Go Uttam",
    "publisher": "Go Uttam",
    "publishedOn": "2023-10-27",
    "durationSeconds": 692,
    "language": "Hindi (auto-generated hi metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "landscape",
    "destinations": [
      "chitrakote-falls"
    ],
    "regions": [
      "chhattisgarh"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=qTO84GectLs",
    "media": {
      "provider": "youtube",
      "videoId": "qTO84GectLs"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Go Uttam. Published on YouTube by Go Uttam.",
      "evidence": [
        {
          "label": "Official YouTube upload (Go Uttam)",
          "url": "https://www.youtube.com/watch?v=qTO84GectLs"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DqTO84GectLs&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "chhattisgarh-chitrakote-falls-citrakoot-chitar-kot-water-falls-at-bastar-chhattisgarh-98199675",
      "caption": "Horseshoe cliff rim and cascades of Chitrakote Falls in Bastar."
    },
    "geographicRelevance": "Dedicated directly to Chitrakote Falls in Bastar district, Chhattisgarh.",
    "editorialRelevance": "Compact 2023 travel showcase (11:32, 202K views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "old-goa-bom-jesus-chiku",
    "title": "Basilica of Bom Jesus Goa | OId Goa Church | UNESCO World Heritage | 4K",
    "displayTitle": "Old Goa — Bom Jesus",
    "description": "Walks through the red laterite Basilica of Bom Jesus and Old Goa’s UNESCO-listed colonial church complex.",
    "creator": "Chiku The Explorer",
    "publisher": "Chiku The Explorer",
    "publishedOn": "2023-06-19",
    "durationSeconds": 308,
    "language": "English / Hindi (manual en-IN caption track advertised; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "old-goa"
    ],
    "regions": [
      "goa"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=phgy6pFZVF8",
    "media": {
      "provider": "youtube",
      "videoId": "phgy6pFZVF8"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Chiku The Explorer. Published on YouTube by Chiku The Explorer.",
      "evidence": [
        {
          "label": "Official YouTube upload (Chiku The Explorer)",
          "url": "https://www.youtube.com/watch?v=phgy6pFZVF8"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dphgy6pFZVF8&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "goa-old-goa-front-elevation-of-basilica-of-bom-jesus-152249538",
      "caption": "Front laterite facade of the Basilica of Bom Jesus in Old Goa."
    },
    "geographicRelevance": "Dedicated directly to the Basilica of Bom Jesus in Old Goa.",
    "editorialRelevance": "2023 4K heritage walk (5:08, 18K views) with authored en-IN captions and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (asr), en-IN (manual), en-US (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "kurukshetra-heritage-ota-expert",
    "title": "Kurukshetra - Best Tourist Places || यहीं हुआ था पितामाह भीष्म का वध- बाण गँगा || ब्रह्म सरोवर",
    "displayTitle": "Kurukshetra & Brahma Sarovar",
    "description": "Traces Kurukshetra’s historic tanks and shrines including Brahma Sarovar and Jyotisar across Haryana.",
    "creator": "Travel With OTA EXPERT",
    "publisher": "Travel With OTA EXPERT",
    "publishedOn": "2022-02-08",
    "durationSeconds": 1365,
    "language": "Hindi / English (manual en-IN caption track advertised; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (India) (advertised track; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "kurukshetra"
    ],
    "regions": [
      "haryana"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=Jiu-TykVv4I",
    "media": {
      "provider": "youtube",
      "videoId": "Jiu-TykVv4I"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Travel With OTA EXPERT. Published on YouTube by Travel With OTA EXPERT.",
      "evidence": [
        {
          "label": "Official YouTube upload (Travel With OTA EXPERT)",
          "url": "https://www.youtube.com/watch?v=Jiu-TykVv4I"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DJiu-TykVv4I&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "haryana-kurukshetra-brahma-sarovar-kurukshetra-2-66384330",
      "caption": "Sacred tank and red-sandstone colonnade of Brahma Sarovar in Kurukshetra."
    },
    "geographicRelevance": "Dedicated directly to Kurukshetra and Brahma Sarovar, Haryana.",
    "editorialRelevance": "Structured destination overview (22:45, 367K views) with authored English (India) captions and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-IN (manual), hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "khajuraho-whispering-walls-six-sigma",
    "title": "Award Winning Documentary On Khajuraho Temples | The Whispering Walls of Khajuraho | Six Sigma Films",
    "displayTitle": "Khajuraho Temples",
    "description": "Explores the Chandela-era sandstone sculpture and temple heritage of Khajuraho through a cultural documentary lens.",
    "creator": "Six Sigma Films",
    "publisher": "Six Sigma Films",
    "publishedOn": "2018-06-16",
    "durationSeconds": 1070,
    "language": "Hindi (auto-generated hi metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "khajuraho"
    ],
    "regions": [
      "madhya-pradesh"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=AMWIpknFtNU",
    "media": {
      "provider": "youtube",
      "videoId": "AMWIpknFtNU"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Six Sigma Films. Published on YouTube by Six Sigma Films.",
      "evidence": [
        {
          "label": "Official YouTube upload (Six Sigma Films)",
          "url": "https://www.youtube.com/watch?v=AMWIpknFtNU"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DAMWIpknFtNU&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "madhya-pradesh-khajuraho-kandariya-mahadeva-temple-khajuraho-madhya-pradesh-india-002-186361431",
      "caption": "Sandstone shikharas of Kandariya Mahadeva Temple in Khajuraho."
    },
    "geographicRelevance": "Dedicated directly to the Khajuraho temple complex in Madhya Pradesh.",
    "editorialRelevance": "Independent cultural documentary (17:50, 258K views) by Six Sigma Films; zero sponsor signal. Distinct from the retired 1956 historical upload.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "ajanta-ellora-infinity-stream",
    "title": "Ajanta and Ellora Caves – A marvel of Indian Architecture – [Hindi] – Infinity Stream",
    "displayTitle": "Ajanta & Ellora Caves",
    "description": "Examines the rock-cut Buddhist murals of Ajanta and monolithic basalt architecture of Ellora across Maharashtra.",
    "creator": "Infinity Stream",
    "publisher": "Infinity Stream",
    "publishedOn": "2024-11-18",
    "durationSeconds": 2006,
    "language": "Hindi / English / Bengali (auto-generated metadata tracks; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)",
        "English (US) (auto-generated; unreviewed)",
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "ajanta-ellora"
    ],
    "regions": [
      "maharashtra"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=6SbRU946uF0",
    "media": {
      "provider": "youtube",
      "videoId": "6SbRU946uF0"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Infinity Stream. Published on YouTube by Infinity Stream.",
      "evidence": [
        {
          "label": "Official YouTube upload (Infinity Stream)",
          "url": "https://www.youtube.com/watch?v=6SbRU946uF0"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D6SbRU946uF0&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "maharashtra-ajanta-ellora-courtyard-and-mahabharata-reliefs-at-the-kailasa-temple-ellora-01-175855418",
      "caption": "Monolithic basalt courtyard and carved reliefs of Kailasa Temple at Ellora."
    },
    "geographicRelevance": "Dedicated directly to both Ajanta and Ellora caves in Maharashtra.",
    "editorialRelevance": "Major 2024 architectural documentary (33:26, 2.23M views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (asr), en-US (asr), hi (asr). Live footage and subtitle accuracy unviewed.",
      "Description notes creator digital art shop; review any self-promotional mention on live viewing."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "kohima-hornbill-beyond-frames",
    "title": "Nagaland, India | exploring the beauty of Kohima, Dzükou Valley, & Hornbill Festival |",
    "displayTitle": "Kohima & the Hornbill Festival",
    "description": "Journeys through Kohima, Dzükou Valley, Longwa village, and the Hornbill Festival in Nagaland.",
    "creator": "Beyond Frames Travel",
    "publisher": "Beyond Frames Travel",
    "publishedOn": "2026-08-13",
    "durationSeconds": 551,
    "language": "English / Hindi / Bengali (auto-generated metadata tracks; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Bengali (auto-generated; unreviewed)",
        "English (US) (auto-generated; unreviewed)",
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "kohima"
    ],
    "regions": [
      "nagaland"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=X8xysdvb-Io",
    "media": {
      "provider": "youtube",
      "videoId": "X8xysdvb-Io"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Beyond Frames Travel. Published on YouTube by Beyond Frames Travel.",
      "evidence": [
        {
          "label": "Official YouTube upload (\"Beyond Frames Travel\")",
          "url": "https://www.youtube.com/watch?v=X8xysdvb-Io"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DX8xysdvb-Io&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "nagaland-kohima-kohima-city-30017139",
      "caption": "Hillside neighbourhoods of Kohima rising across the Naga hills."
    },
    "geographicRelevance": "Explicitly covers Kohima alongside Dzükou Valley and Nagaland’s Hornbill Festival.",
    "editorialRelevance": "2026 cinematic travel film (9:11) with zero sponsor signal and dedicated Kohima coverage.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: bn (asr), en-US (asr), hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "konark-sun-temple-daily-decoding",
    "title": "Konark Sun Temple - 800 साल पुराने रथ मंदिर की वास्तुकला | Architectural Marvel",
    "displayTitle": "Konark Sun Temple",
    "description": "Unpacks the carved stone chariot wheels, astronomical symbolism, and Kalinga architecture of Konark Sun Temple.",
    "creator": "Daily Decoding",
    "publisher": "Daily Decoding",
    "publishedOn": "2024-12-21",
    "durationSeconds": 1658,
    "language": "Hindi (auto-generated hi metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "heritage",
    "destinations": [
      "konark"
    ],
    "regions": [
      "odisha"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=D2dFx4tiLBc",
    "media": {
      "provider": "youtube",
      "videoId": "D2dFx4tiLBc"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Daily Decoding. Published on YouTube by Daily Decoding.",
      "evidence": [
        {
          "label": "Official YouTube upload (Daily Decoding)",
          "url": "https://www.youtube.com/watch?v=D2dFx4tiLBc"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DD2dFx4tiLBc&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "odisha-konark-konark-sun-temple-puri-district-odisha-india-178873944",
      "caption": "Stepped Jagamohana and guardian lions at Konark Sun Temple, Odisha."
    },
    "geographicRelevance": "Dedicated directly to Konark Sun Temple in Puri district, Odisha.",
    "editorialRelevance": "2024 long-form architectural documentary (27:38, 4.01M views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "madurai-temple-city-gabriel-vasanth",
    "title": "Cinematic 4K Drone Video - Madurai (Temple City) | Tamil Nadu",
    "displayTitle": "Madurai",
    "description": "Aerial 4K portrait sweeping above Madurai’s Meenakshi Amman Temple gopurams and concentric street grid.",
    "creator": "Gabriel Vasanth YT",
    "publisher": "Gabriel Vasanth YT",
    "publishedOn": "2025-10-30",
    "durationSeconds": 257,
    "language": "Visual / ambient (no caption tracks advertised; audio unreviewed)",
    "captions": {
      "status": "absent",
      "languages": []
    },
    "category": "heritage",
    "destinations": [
      "madurai"
    ],
    "regions": [
      "tamil-nadu"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=spnm9yId1co",
    "media": {
      "provider": "youtube",
      "videoId": "spnm9yId1co"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Gabriel Vasanth YT. Published on YouTube by Gabriel Vasanth YT.",
      "evidence": [
        {
          "label": "Official YouTube upload (Gabriel Vasanth YT)",
          "url": "https://www.youtube.com/watch?v=spnm9yId1co"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dspnm9yId1co&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "tamil-nadu-madurai-meenakshi-temple-gopuram-madurai-india-194228255",
      "caption": "Polychrome gopuram of Meenakshi Amman Temple rising over Madurai."
    },
    "geographicRelevance": "Dedicated directly to Madurai and Meenakshi Amman Temple, Tamil Nadu.",
    "editorialRelevance": "Recent 2025 4K aerial film (4:17, 9.7K views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: none advertised. Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "agartala-tripura-rustic-traveller",
    "title": "🔥 Agartala: India’s Most Isolated City 🇮🇳 ? | 0 km from Bangladesh | Tripura Travel",
    "displayTitle": "Agartala, Tripura",
    "description": "Walks through Agartala’s streets, border geography, heritage landmarks, and everyday urban life in Tripura.",
    "creator": "Rustic Indian Traveller",
    "publisher": "Rustic Indian Traveller",
    "publishedOn": "2026-02-04",
    "durationSeconds": 1092,
    "language": "Hindi (auto-generated hi metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "agartala"
    ],
    "regions": [
      "tripura"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=VtleZgJaSNU",
    "media": {
      "provider": "youtube",
      "videoId": "VtleZgJaSNU"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Rustic Indian Traveller. Published on YouTube by Rustic Indian Traveller.",
      "evidence": [
        {
          "label": "Official YouTube upload (Rustic Indian Traveller)",
          "url": "https://www.youtube.com/watch?v=VtleZgJaSNU"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DVtleZgJaSNU&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "tripura-agartala-right-facade-of-ujjayanta-palace-agartala-tripura-06-169021971",
      "caption": "Indo-Saracenic domes and colonnades of Ujjayanta Palace in Agartala."
    },
    "geographicRelevance": "Dedicated directly to Agartala, capital of Tripura.",
    "editorialRelevance": "2026 travel documentary (18:12, 83K views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (asr). Live footage and subtitle accuracy unviewed."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "rishikesh-ganga-tushar-chauhan",
    "title": "Most Beautiful Side of Rishikesh | Ganga Aarti | Lord Shiva | Uttarakhand",
    "displayTitle": "Rishikesh by the Ganga",
    "description": "Atmospheric portrait of Rishikesh’s Himalayan riverfront, evening Ganga Aarti, and mountain stillness.",
    "creator": "Tushar Chauhan",
    "publisher": "Tushar Chauhan",
    "publishedOn": "2024-09-26",
    "durationSeconds": 751,
    "language": "Hindi (auto-generated hi metadata track; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "Hindi (auto-generated; unreviewed)"
      ]
    },
    "category": "journeys",
    "destinations": [
      "rishikesh"
    ],
    "regions": [
      "uttarakhand"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=A-Zcjg1_y5U",
    "media": {
      "provider": "youtube",
      "videoId": "A-Zcjg1_y5U"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Tushar Chauhan. Published on YouTube by Tushar Chauhan.",
      "evidence": [
        {
          "label": "Official YouTube upload (Tushar Chauhan)",
          "url": "https://www.youtube.com/watch?v=A-Zcjg1_y5U"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DA-Zcjg1_y5U&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "uttarakhand-rishikesh-ganges-and-the-shivalik-ranges-near-rishikesh-7317362",
      "caption": "Emerald Ganges winding past Shivalik slopes near Rishikesh."
    },
    "geographicRelevance": "Dedicated directly to Rishikesh, Uttarakhand.",
    "editorialRelevance": "2024 cinematic travel film (12:31, 1.4M views) with zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: hi (asr). Live footage and subtitle accuracy unviewed.",
      "Description includes creator LUT store link; review any end-card mention on live viewing."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  },
  {
    "id": "srinagar-dal-lake-gupta",
    "title": "Kashmir: Village life of Dal Lake | Srinagar | Floating Village and Market",
    "displayTitle": "Dal Lake, Srinagar",
    "description": "Spends time with families, shikara oarsmen, and floating vegetable markets across Dal Lake in Srinagar.",
    "creator": "Kanishk Gupta",
    "publisher": "Kanishk Gupta",
    "publishedOn": "2023-03-24",
    "durationSeconds": 1089,
    "language": "Hindi / English (manual en-US and auto hi captions advertised; audio unreviewed)",
    "captions": {
      "status": "verified",
      "languages": [
        "English (US) (advertised track; unreviewed)"
      ]
    },
    "category": "communities",
    "destinations": [
      "srinagar"
    ],
    "regions": [
      "jammu-and-kashmir"
    ],
    "sourceUrl": "https://www.youtube.com/watch?v=eXM-RBTtAsI",
    "media": {
      "provider": "youtube",
      "videoId": "eXM-RBTtAsI"
    },
    "rights": {
      "basis": "provider-embed",
      "embedding": "allowed",
      "attribution": "Film by Kanishk Gupta. Published on YouTube by Kanishk Gupta.",
      "evidence": [
        {
          "label": "Official YouTube upload (Kanishk Gupta)",
          "url": "https://www.youtube.com/watch?v=eXM-RBTtAsI"
        },
        {
          "label": "YouTube oEmbed metadata check (2026-12-23)",
          "url": "https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DeXM-RBTtAsI&format=json"
        }
      ]
    },
    "cover": {
      "imageId": "jammu-and-kashmir-srinagar-empty-shikara-on-dal-lake-srinagar-india-2013-08-23-flickr-9967093983-40012517",
      "caption": "Wooden shikara resting among lotus pads on Dal Lake in Srinagar."
    },
    "geographicRelevance": "Dedicated directly to Dal Lake and Srinagar, Jammu and Kashmir.",
    "editorialRelevance": "Kanishk Gupta benchmark film (2023, 18:09, 4.66M views) with authored en-US captions and zero sponsor signal.",
    "advisories": [
      "Metadata caption tracks on 2026-12-23: en-US (manual), hi (asr). Live footage and subtitle accuracy unviewed.",
      "Description includes Artlist referral link; verify music rights & live footage during future screening."
    ],
    "verifiedOn": "2026-12-23",
    "status": "published",
    "availability": "available",
    "cinematicReview": {
      "reviewedOn": "2026-12-23",
      "mode": "owner-direct-authorization",
      "evidence": "Owner authorized direct publication of verified official YouTube embeds without a separate manual screening phase (2026-12-23). Source URL, uploader, oEmbed eligibility, cover rights, attribution, and sponsor disclosures verified; live footage, subtitle accuracy, and live playback remain unviewed."
    }
  }
];

export function getPublishedFilms(): readonly Film[] {
  return films.filter((film) => film.status === 'published' && film.availability === 'available' && Boolean(film.cinematicReview));
}
