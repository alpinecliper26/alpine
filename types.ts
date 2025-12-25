
export interface Clip {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  downloadUrl: string;
  date: string;
  duration: string;
}

export type Category = 'All' | 'WEBSERIES' | 'MARVEL' | 'CARS' | 'F1' | 'ANIME';
