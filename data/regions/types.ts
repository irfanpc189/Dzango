import type { VerifiedFact } from '../destinations';
import type { ImageId } from '../images';

export type RegionalCategory =
  | 'identity' | 'geography' | 'history' | 'culture' | 'cuisine' | 'festivals'
  | 'languages' | 'livelihoods' | 'arts' | 'architecture' | 'nature'
  | 'destinations' | 'experiences' | 'practical';

export type RegionalClaim = VerifiedFact<string> & {
  id: string;
  category: RegionalCategory;
};

export type RegionalEntry = {
  sections: {
    id: string;
    title: string;
    claims: RegionalClaim[];
    photograph?: { imageId: ImageId; caption: string; width: number; height: number };
  }[];
};
