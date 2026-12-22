import type { ImageId } from '../images';

export type FactSource = { label: string; url: `https://${string}` };
export type VerifiedFact<T> = { value: T; sources: FactSource[]; lastVerified: string; note?: string };
export type NearbyEditorial = { id: string; blurb: string }[];
export type StayAndEat = {
  stay?: { title: string; body: string }[];
  eat?: { title: string; body: string }[];
};
export type TravellerNote = {
  title: string;
  body: string;
};
export type PracticalGuideData = {
  houseboatAccess?: string;
  ferryRoutes?: string;
  acclimatisation?: string;
};
export type AltitudeMetric = { label: string; elevation: string };
export type Treasure = 'places'|'culture'|'food'|'nature'|'stories';
export type Destination = {
  id: string;
  status: 'draft' | 'published';
  tier: 'flagship' | 'standard' | 'light';
  title: string;
  altName?: string;
  name?: string;
  state: string;
  region?: string;
  treasures?: string[];
  treasureTags?: Treasure[];
  moods?: string[];
  tagline?: string;
  lastVerified?: string;
  quickFacts?: {
    idealDuration?: string;
    bestSeason?: string;
    nearestAirport?: string;
    nearestRailway?: string;
    languages?: string[];
    budget?: { budget: string; mid: string; comfort: string };
  };
  facts?: {
    bestSeason?: VerifiedFact<{ summary: string; months?: number[] }>;
    nearestAirport?: VerifiedFact<{ name: string; city?: string; iata: string; alternative?: { name: string; iata: string }; summary?: string }>;
    nearestRailway?: VerifiedFact<{ station: string; summary?: string }>;
    roads?: VerifiedFact<{ summary: string }>;
    permits?: VerifiedFact<{ summary: string }>;
    altitude?: VerifiedFact<{
      base?: AltitudeMetric;
      highPoint?: AltitudeMetric;
      leh?: string;
      khardungLa?: string;
      advice: string;
    }>;
    heritage?: VerifiedFact<{ summary: string }>;
    agriculture?: VerifiedFact<{ summary: string }>;
    culture?: VerifiedFact<{ summary: string }>;
    ecology?: VerifiedFact<{ summary: string }>;
    cuisine?: VerifiedFact<{ summary: string }>;
  };
  images?: ImageId[];
  gallery?: ImageId[];
  whyVisit?: string[];
  editorial?: {
    thingsToDo?: { title: string; body: string }[];
    nearby?: NearbyEditorial;
    stayAndEat?: StayAndEat;
    travellerNotes?: TravellerNote[];
    practicalGuide?: PracticalGuideData;
  };
  stayAndEat?: StayAndEat;
  travellerNotes?: TravellerNote[];
  practicalGuide?: PracticalGuideData;
  nearby?: string[];
};
