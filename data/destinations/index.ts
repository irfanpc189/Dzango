import type { Destination } from './types';
import ladakh from './ladakh';
import alleppey from './alleppey';
import cherrapunji from './cherrapunji';
import varanasi from './varanasi';
import jaipur from './jaipur';
import hampi from './hampi';
import amritsar from './amritsar';
import kutch from './kutch';
import arakuValley from './araku-valley';
import tawang from './tawang';
import kaziranga from './kaziranga';
import bodhGaya from './bodh-gaya';
import chitrakoteFalls from './chitrakote-falls';
import oldGoa from './old-goa';
import kurukshetra from './kurukshetra';
import spitiValley from './spiti-valley';
import netarhat from './netarhat';
import khajuraho from './khajuraho';
import ajantaEllora from './ajanta-ellora';
import loktakLake from './loktak-lake';
import aizawl from './aizawl';
import kohima from './kohima';
import konark from './konark';
import gangtok from './gangtok';
import madurai from './madurai';
import hyderabad from './hyderabad';
import agartala from './agartala';
import rishikesh from './rishikesh';
import darjeeling from './darjeeling';
import havelockIsland from './havelock-island';
import rockGarden from './rock-garden';
import diu from './diu';
import oldDelhi from './old-delhi';
import srinagar from './srinagar';
import agattiIsland from './agatti-island';
import puducherry from './puducherry';

export type * from './types';

export const destinations: Destination[] = [
  ladakh,
  alleppey,
  cherrapunji,
  varanasi,
  jaipur,
  hampi,
  amritsar,
  kutch,
  arakuValley,
  tawang,
  kaziranga,
  bodhGaya,
  chitrakoteFalls,
  oldGoa,
  kurukshetra,
  spitiValley,
  netarhat,
  khajuraho,
  ajantaEllora,
  loktakLake,
  aizawl,
  kohima,
  konark,
  gangtok,
  madurai,
  hyderabad,
  agartala,
  rishikesh,
  darjeeling,
  havelockIsland,
  rockGarden,
  diu,
  oldDelhi,
  srinagar,
  agattiIsland,
  puducherry,
];

export function getDestination(id: string) { return destinations.find((destination) => destination.id === id); }
export function getPublishedDestinations(): Destination[] { return destinations.filter((d) => d.status === 'published'); }
export function getVisibleDestinations(): Destination[] { return process.env.NODE_ENV === 'production' ? destinations.filter((d) => d.status === 'published') : destinations; }
