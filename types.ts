export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  COUNTRIES = 'COUNTRIES',
  STOPWATCH = 'STOPWATCH',
  SETTINGS = 'SETTINGS'
}

export interface CountryData {
  name: string;
  capital: string;
  population: string;
  currency: string;
  officialLanguage: string;
  region: string;
  description: string;
  funFacts: string[];
  majorExports: string[];
  gdp: string;
  internetDomain: string;
  callingCode: string;
}

export interface AdProps {
  size: 'banner' | 'sidebar' | 'square';
  className?: string;
}

export interface Lap {
  id: number;
  time: number;
  split: number;
}