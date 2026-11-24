import type { Destination, VerifiedFact } from './destinations';
import type { ImageId } from './images';

export type StateRecord = { slug: string; name: string; kind: 'state' | 'union-territory'; tier: 'flagship' | 'standard' | 'light'; intro?: string; heroImage?: ImageId; destinations: Destination['id'][]; facts?: { bestSeason?: VerifiedFact<string> } };
const stateNames: Array<[string, string]> = [
  ['andhra-pradesh','Andhra Pradesh'],['arunachal-pradesh','Arunachal Pradesh'],['assam','Assam'],['bihar','Bihar'],['chhattisgarh','Chhattisgarh'],['goa','Goa'],['gujarat','Gujarat'],['haryana','Haryana'],['himachal-pradesh','Himachal Pradesh'],['jharkhand','Jharkhand'],['karnataka','Karnataka'],['kerala','Kerala'],['madhya-pradesh','Madhya Pradesh'],['maharashtra','Maharashtra'],['manipur','Manipur'],['meghalaya','Meghalaya'],['mizoram','Mizoram'],['nagaland','Nagaland'],['odisha','Odisha'],['punjab','Punjab'],['rajasthan','Rajasthan'],['sikkim','Sikkim'],['tamil-nadu','Tamil Nadu'],['telangana','Telangana'],['tripura','Tripura'],['uttar-pradesh','Uttar Pradesh'],['uttarakhand','Uttarakhand'],['west-bengal','West Bengal'],
  ['andaman-and-nicobar-islands','Andaman and Nicobar Islands'],['chandigarh','Chandigarh'],['dadra-and-nagar-haveli-and-daman-and-diu','Dadra and Nagar Haveli and Daman and Diu'],['delhi','Delhi'],['jammu-and-kashmir','Jammu and Kashmir'],['ladakh','Ladakh'],['lakshadweep','Lakshadweep'],['puducherry','Puducherry'],
];
const stateDestinations: Record<string, Destination['id'][]> = {
  ladakh: ['ladakh'],
  kerala: ['alleppey'],
  meghalaya: ['cherrapunji'],
  'uttar-pradesh': ['varanasi'],
  rajasthan: ['jaipur'],
  karnataka: ['hampi'],
  punjab: ['amritsar'],
  gujarat: ['kutch'],
  'andhra-pradesh': ['araku-valley'],
  'arunachal-pradesh': ['tawang'],
  'assam': ['kaziranga'],
  'bihar': ['bodh-gaya'],
  'chhattisgarh': ['chitrakote-falls'],
  'goa': ['old-goa'],
  'haryana': ['kurukshetra'],
  'himachal-pradesh': ['spiti-valley'],
  'jharkhand': ['netarhat'],
  'madhya-pradesh': ['khajuraho'],
  'maharashtra': ['ajanta-ellora'],
  'manipur': ['loktak-lake'],
  'mizoram': ['aizawl'],
  'nagaland': ['kohima'],
  'odisha': ['konark'],
  'sikkim': ['gangtok'],
  'tamil-nadu': ['madurai'],
  'telangana': ['hyderabad'],
  'tripura': ['agartala'],
  'uttarakhand': ['rishikesh'],
  'west-bengal': ['darjeeling'],
  'andaman-and-nicobar-islands': ['havelock-island'],
  'chandigarh': ['rock-garden'],
  'dadra-and-nagar-haveli-and-daman-and-diu': ['diu'],
  'delhi': ['old-delhi'],
  'jammu-and-kashmir': ['srinagar'],
  'lakshadweep': ['agatti-island'],
  'puducherry': ['puducherry'],
};

export const states: StateRecord[] = stateNames.map(([slug, name]) => ({
  slug,
  name,
  kind: slug === 'ladakh' || ['andaman-and-nicobar-islands','chandigarh','dadra-and-nagar-haveli-and-daman-and-diu','delhi','jammu-and-kashmir','lakshadweep','puducherry'].includes(slug) ? 'union-territory' : 'state',
  tier: 'standard',
  destinations: stateDestinations[slug] ?? [],
}));
export const getState = (slug: string) => states.find((state) => state.slug === slug);
