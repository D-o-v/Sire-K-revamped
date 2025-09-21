import { useMemo } from 'react';

interface LocationInfo {
  country: string;
  city: string;
  address: string;
  timezone: string;
  phone: string;
  isHQ: boolean;
}

export function useLocation(): LocationInfo {
  return useMemo(() => {
    const hostname = window.location.hostname;
    const isCanada = hostname.endsWith('.ca');
    
    if (isCanada) {
      return {
        country: 'Canada',
        city: 'Winnipeg',
        address: 'Winnipeg MB R3X 0V7',
        timezone: 'GMT-6 (CST)',
        phone: '+1 (204) 123-4567',
        isHQ: false,
      };
    } else {
      return {
        country: 'Nigeria',
        city: 'Lagos',
        address: 'Victoria Island, Lagos 101241',
        timezone: 'GMT+1 (WAT)',
        phone: '+234 (0) 123-456-789',
        isHQ: true,
      };
    }
  }, []);
}