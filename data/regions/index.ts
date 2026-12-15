import { andhraPradesh } from './andhra-pradesh';
import { himachalPradesh } from './himachal-pradesh';
import { jammuAndKashmir } from './jammu-and-kashmir';
import { kerala } from './kerala';
import { karnataka } from './karnataka';
import { ladakh } from './ladakh';
import { puducherry } from './puducherry';
import { tamilNadu } from './tamil-nadu';
import { telangana } from './telangana';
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
};
