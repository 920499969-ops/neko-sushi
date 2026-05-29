export interface RestaurantInfo {
  nameKey: string;
  nameJp: string;
  taglineKey: string;
  storyKey: string;
  address: {
    fullKey: string;
    districtKey: string;
    nearestStationKey: string;
  };
  hours: {
    daysKey: string;
    lunchTime: string;
    dinnerTime: string;
  }[];
  phone: string;
  email: string;
}
