export interface Country {
  id: string;
  iso2Code: string;
  name: string;
  region: {
    id: string;
    value: string;
  };
  incomeLevel: {
    id: string;
    value: string;
  };
  capitalCity: string;
  longitude: string;
  latitude: string;
}