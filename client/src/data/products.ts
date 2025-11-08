import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Фиолетовая поло",
    price: 1500,
    image: "/img/gant.jpg",
    images: ["img/g2.jpg", "img/g3.jpg", "img/g4.jpg"],
    description:
      "Стильная фиолетовая поло из качественного хлопка. Идеально подходит для повседневной носки и офиса. Комфортная посадка, дышащий материал.",
    category: "Поло",
  },
  {
    id: "2",
    name: "Черные джинсы",
    price: 2000,
    image:
      "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1505503693641-c55953c938d3?w=800&h=800&fit=crop",
    ],
    description:
      "Классические черные джинсы с идеальной посадкой. Прочный деним, удобный крой. Подходят для любого стиля.",
    category: "Джинсы",
  },
  {
    id: "3",
    name: "Белая футболка",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop",
    ],
    description:
      "Базовая белая футболка из 100% хлопка. Универсальный предмет гардероба, который подходит ко всему.",
    category: "Футболки",
  },
  {
    id: "4",
    name: "Лавандовое платье",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1595777712802-4b01d60ce4d8?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1595777712802-4b01d60ce4d8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=800&h=800&fit=crop",
    ],
    description:
      "Элегантное лавандовое платье с мягкой драпировкой. Идеально для вечеринок и особых случаев. Комфортный и стильный дизайн.",
    category: "Платья",
  },
  {
    id: "5",
    name: "Серая толстовка",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1556821552-5ff63b1b94d0?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821552-5ff63b1b94d0?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1604695573706-e8ac120e8f80?w=800&h=800&fit=crop",
    ],
    description:
      "Уютная серая толстовка из мягкого флиса. Идеальна для прохладной погоды. Практичный и удобный выбор.",
    category: "Толстовки",
  },
  {
    id: "6",
    name: "Розовый кардиган",
    price: 2200,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&h=800&fit=crop",
    ],
    description:
      "Нежный розовый кардиган с пуговицами. Легкий и элегантный предмет, подходит для любого сезона.",
    category: "Кардиганы",
  },
];
