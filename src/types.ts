export type Page = 'home' | 'rooms' | 'contact';

export interface Room {
  id: number;
  name: string;
  description: string;
  amenities: string[];
  hasSeaView: boolean;
  image: string;
}
