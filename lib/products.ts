export type Product = {
  id: string;
  name: string;
  priceNgn: number;
  image: string;
  sizes: string[];
  colors: string[];
};

export const products: Product[] = [
  {
    id: "dress-1",
    name: "Ankara Midi Dress",
    priceNgn: 25000,
    image: "/dress.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Blue", "Black"]
  },
  {
    id: "set-1",
    name: "Luxury Two-Piece Set",
    priceNgn: 35000,
    image: "/set.jpg",
    sizes: ["S", "M", "L"],
    colors: ["Gold", "Black"]
  },
  {
    id: "top-1",
    name: "Silk Blouse",
    priceNgn: 18000,
    image: "/top.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Pink", "Black"]
  }
];