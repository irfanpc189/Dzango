import { andhraPradesh } from './andhra-pradesh';
import { kerala } from './kerala';
import { karnataka } from './karnataka';
import { puducherry } from './puducherry';
import { tamilNadu } from './tamil-nadu';
import { telangana } from './telangana';
import type { RegionalEntry } from './types';

export const regionalEntries: Partial<Record<string, RegionalEntry>> = {
  kerala, 'tamil-nadu': tamilNadu, karnataka, 'andhra-pradesh': andhraPradesh, telangana, puducherry,
};
