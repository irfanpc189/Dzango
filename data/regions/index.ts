import { andhraPradesh } from './andhra-pradesh';
import { bihar } from './bihar';
import { chandigarh } from './chandigarh';
import { delhi } from './delhi';
import { haryana } from './haryana';
import { himachalPradesh } from './himachal-pradesh';
import { jammuAndKashmir } from './jammu-and-kashmir';
import { kerala } from './kerala';
import { karnataka } from './karnataka';
import { ladakh } from './ladakh';
import { puducherry } from './puducherry';
import { punjab } from './punjab';
import { rajasthan } from './rajasthan';
import { tamilNadu } from './tamil-nadu';
import { telangana } from './telangana';
import { uttarPradesh } from './uttar-pradesh';
import { uttarakhand } from './uttarakhand';
import type { RegionalEntry } from './types';

export const regionalEntries: Partial<Record<string, RegionalEntry>> = {
  kerala,
  'tamil-nadu': tamilNadu,
  karnataka,
  'andhra-pradesh': andhraPradesh,
  telangana,
  puducherry,
  ladakh,
  'jammu-and-kashmir': jammuAndKashmir,
  'himachal-pradesh': himachalPradesh,
  uttarakhand,
  punjab,
  chandigarh,
  haryana,
  delhi,
  'uttar-pradesh': uttarPradesh,
  bihar,
  rajasthan,
};
