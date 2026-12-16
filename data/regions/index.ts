import { andamanAndNicobarIslands } from './andaman-and-nicobar-islands';
import { andhraPradesh } from './andhra-pradesh';
import { arunachalPradesh } from './arunachal-pradesh';
import { assam } from './assam';
import { bihar } from './bihar';
import { chandigarh } from './chandigarh';
import { chhattisgarh } from './chhattisgarh';
import { dadraAndNagarHaveliAndDamanAndDiu } from './dadra-and-nagar-haveli-and-daman-and-diu';
import { delhi } from './delhi';
import { goa } from './goa';
import { gujarat } from './gujarat';
import { haryana } from './haryana';
import { himachalPradesh } from './himachal-pradesh';
import { jammuAndKashmir } from './jammu-and-kashmir';
import { jharkhand } from './jharkhand';
import { kerala } from './kerala';
import { karnataka } from './karnataka';
import { ladakh } from './ladakh';
import { lakshadweep } from './lakshadweep';
import { madhyaPradesh } from './madhya-pradesh';
import { maharashtra } from './maharashtra';
import { manipur } from './manipur';
import { meghalaya } from './meghalaya';
import { mizoram } from './mizoram';
import { nagaland } from './nagaland';
import { odisha } from './odisha';
import { puducherry } from './puducherry';
import { punjab } from './punjab';
import { rajasthan } from './rajasthan';
import { sikkim } from './sikkim';
import { tamilNadu } from './tamil-nadu';
import { telangana } from './telangana';
import { tripura } from './tripura';
import { uttarPradesh } from './uttar-pradesh';
import { uttarakhand } from './uttarakhand';
import { westBengal } from './west-bengal';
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
  gujarat,
  maharashtra,
  goa,
  'madhya-pradesh': madhyaPradesh,
  chhattisgarh,
  'dadra-and-nagar-haveli-and-daman-and-diu': dadraAndNagarHaveliAndDamanAndDiu,
  odisha,
  'west-bengal': westBengal,
  jharkhand,
  'arunachal-pradesh': arunachalPradesh,
  assam,
  manipur,
  meghalaya,
  mizoram,
  nagaland,
  sikkim,
  tripura,
  'andaman-and-nicobar-islands': andamanAndNicobarIslands,
  lakshadweep,
};
