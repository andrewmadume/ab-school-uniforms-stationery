export const business = {
  name: "AB School Uniforms & Stationery",
  whatsapp: "",
  phone: "",
  email: "",
  address: "",
  hours: "",
};
export const groups: Record<string, string[]> = {
  "School Uniforms": [
    "School Shirts",
    "School Trousers",
    "School Shorts",
    "School Skirts",
    "School Dresses",
    "School Jerseys",
    "School Sweaters",
    "School Blazers",
    "School Tracksuits",
    "School Sportswear",
    "School Socks",
    "School Ties",
    "School Belts",
    "School Uniform Accessories",
  ],
  "School Shoes": [
    "Boys’ School Shoes",
    "Girls’ School Shoes",
    "Formal School Shoes",
    "Sports Shoes",
    "School Sandals",
    "Socks and Shoe Accessories",
  ],
  "Bags & Accessories": [
    "School Backpacks",
    "Primary School Bags",
    "Secondary School Bags",
    "Lunch Bags",
    "Pencil Cases",
    "Water Bottles",
    "Geometry Sets",
    "School Accessories",
  ],
  Stationery: [
    "Blue Pens",
    "Black Pens",
    "Red Pens",
    "Pencils",
    "Mechanical Pencils",
    "Erasers",
    "Sharpeners",
    "Highlighters",
    "Permanent Markers",
    "Whiteboard Markers",
    "Exercise Books",
    "Counter Books",
    "Hardcover Books",
    "A4 Paper",
    "A3 Paper",
    "Ruled Paper",
    "Graph Paper",
    "Drawing Books",
    "Notebooks",
    "Mathematical Sets",
    "Scientific Calculators",
    "Mathematical Instruments",
    "Rulers",
    "Protractors",
    "Compasses",
    "Set Squares",
    "Crayons",
    "Colouring Pencils",
    "Paints",
    "Paintbrushes",
    "Drawing Pencils",
    "Glue Sticks",
    "Scissors",
    "Craft Paper",
    "Files and Folders",
    "Staplers",
    "Staples",
    "Sticky Notes",
    "Adhesives",
    "Correction Fluid",
    "Book Covers",
    "Labels",
    "Printer Paper",
    "Printing Supplies",
    "Office Files",
    "Pens",
    "Notepads",
    "Desk Accessories",
  ],
};
export const photos = {
  uniform:
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80",
  shoes:
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
  bags: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
  stationery:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  books:
    "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=80",
  pencils:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
};
export type Product = {
  id: string;
  name: string;
  group: string;
  price: number;
  available: boolean;
  sizes: string[];
  colors: string[];
  fit: string;
  image: string;
};
export const products: Product[] = Object.entries(groups).flatMap(
  ([group, names], g) =>
    names.map((name, i) => ({
      id: `${g}-${i}`,
      name,
      group,
      price:
        group === "School Uniforms"
          ? [12, 18, 10, 15, 22, 20, 24, 38, 30, 16, 3, 5, 6, 4][i]
          : group === "School Shoes"
            ? [25, 25, 30, 28, 18, 4][i]
            : group === "Bags & Accessories"
              ? [22, 16, 26, 8, 4, 6, 5, 3][i]
              : [
                  1, 1, 1, 0.5, 2, 0.5, 0.5, 2, 2, 2, 1, 3, 5, 7, 12, 2, 2, 3,
                  4, 5, 18, 6, 1, 1, 2, 2, 3, 4, 5, 3, 2, 1.5, 2, 3, 2, 4, 1, 2,
                  2, 1.5, 1, 1, 7, 12, 3, 1, 2, 5,
                ][i],
      available: i % 7 !== 6,
      sizes:
        group === "School Uniforms"
          ? ["XS", "S", "M", "L", "XL", "Age 6–7", "Age 8–9", "Age 10–11"]
          : group === "School Shoes" && i < 5
            ? [
                "28",
                "29",
                "30",
                "31",
                "32",
                "33",
                "34",
                "35",
                "36",
                "37",
                "38",
                "39",
                "40",
                "41",
                "42",
              ]
            : [],
      colors:
        group === "School Uniforms"
          ? ["White", "Navy", "Royal blue", "Grey"]
          : group === "School Shoes"
            ? ["Black", "White"]
            : ["Assorted"],
      fit:
        group === "School Uniforms"
          ? i === 3 || i === 4
            ? "Girls"
            : "Unisex"
          : group === "School Shoes" && i === 0
            ? "Boys"
            : group === "School Shoes" && i === 1
              ? "Girls"
              : "Unisex",
      image:
        group === "School Uniforms"
          ? photos.uniform
          : group === "School Shoes"
            ? photos.shoes
            : group === "Bags & Accessories"
              ? photos.bags
              : /Books|Paper|Notebooks|Notepads/.test(name)
                ? photos.books
                : photos.pencils,
    })),
);
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n,
  );
