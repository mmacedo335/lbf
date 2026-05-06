export interface StoreItemProps {
  title?: string;
  image?: {
    src: string;
    alt: string;
  };
  address?: string;
  phone?: string;
  operatingHours?: string;
  features?: string[];
  appointmentButton?: {
    text: string;
    url: string;
  };
  directionsButton?: {
    text: string;
    url: string;
  };
}
