export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  category: string;
}

export interface MessengerLink {
  id: string;
  name: string;
  icon: string;
  url: string;
}
