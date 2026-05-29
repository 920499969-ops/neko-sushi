import type { RestaurantInfo } from '../types/restaurant';

export const restaurantInfo: RestaurantInfo = {
  nameKey: 'restaurant.name',
  nameJp: '猫寿司',
  taglineKey: 'restaurant.tagline',
  storyKey: 'restaurant.story',
  address: {
    fullKey: 'restaurant.address',
    districtKey: 'restaurant.district',
    nearestStationKey: 'restaurant.nearestStation',
  },
  hours: [
    { daysKey: 'hours.weekday', lunchTime: '11:30 - 14:00', dinnerTime: '17:30 - 22:00' },
    { daysKey: 'hours.weekend', lunchTime: '11:00 - 14:30', dinnerTime: '17:00 - 22:30' },
  ],
  phone: '+86 21-5432-1098',
  email: 'hello@nekosushi.sh',
};
