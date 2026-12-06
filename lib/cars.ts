// Sample data for now.
// Later this will come from a database (we'll add that with the admin backend).

export type ListingType = "sale" | "rent";

export type Car = {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number; // for rentals this is the price per day
  mileage: number;
  location: string;
  bodyType: string; // matches a value in bodyTypes below, e.g. "suv"
  transmission: "Manual" | "Automatic";
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  color: string;
  images: string[]; // photo URLs. Empty for now, owners will upload these later
  description?: string; // written by the owner. We make one up if it is missing
  sellerName: string;
  sellerPhone: string; // South African number, e.g. "0825550101"
  listingType: ListingType;
};

export const carsForSale: Car[] = [
  { id: "1", slug: "2019-toyota-hilux-2-8-gd-6", make: "Toyota", model: "Hilux 2.8 GD-6", year: 2019, price: 449900, mileage: 98000, location: "Johannesburg, Gauteng", bodyType: "bakkie", transmission: "Manual", fuel: "Diesel", color: "White", images: [], sellerName: "Thabo M.", sellerPhone: "0825550101", listingType: "sale" },
  { id: "2", slug: "2021-volkswagen-polo-1-0-tsi", make: "Volkswagen", model: "Polo 1.0 TSI", year: 2021, price: 259900, mileage: 54000, location: "Cape Town, Western Cape", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Silver", images: [], sellerName: "Lerato K.", sellerPhone: "0735550102", listingType: "sale" },
  { id: "3", slug: "2018-bmw-320d-m-sport", make: "BMW", model: "320d M Sport", year: 2018, price: 339000, mileage: 112000, location: "Pretoria, Gauteng", bodyType: "sedan", transmission: "Automatic", fuel: "Diesel", color: "Black", images: [], sellerName: "Pieter V.", sellerPhone: "0845550103", listingType: "sale" },
  { id: "4", slug: "2022-suzuki-swift-1-2-glx", make: "Suzuki", model: "Swift 1.2 GLX", year: 2022, price: 219500, mileage: 31000, location: "Durban, KwaZulu-Natal", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Grey", images: [], sellerName: "Ayesha D.", sellerPhone: "0765550104", listingType: "sale" },
  { id: "9", slug: "2020-ford-ranger-2-0-bi-turbo", make: "Ford", model: "Ranger 2.0 Bi-Turbo", year: 2020, price: 579900, mileage: 76000, location: "Bloemfontein, Free State", bodyType: "bakkie", transmission: "Automatic", fuel: "Diesel", color: "Blue", images: [], sellerName: "Thabo M.", sellerPhone: "0825550101", listingType: "sale" },
  { id: "10", slug: "2020-hyundai-tucson-2-0-premium", make: "Hyundai", model: "Tucson 2.0 Premium", year: 2020, price: 389000, mileage: 68000, location: "Sandton, Gauteng", bodyType: "suv", transmission: "Automatic", fuel: "Petrol", color: "Red", images: [], sellerName: "Lerato K.", sellerPhone: "0735550102", listingType: "sale" },
  { id: "11", slug: "2017-mercedes-benz-c200", make: "Mercedes-Benz", model: "C200 AMG Line", year: 2017, price: 329000, mileage: 121000, location: "Cape Town, Western Cape", bodyType: "sedan", transmission: "Automatic", fuel: "Petrol", color: "White", images: [], sellerName: "Pieter V.", sellerPhone: "0845550103", listingType: "sale" },
  { id: "12", slug: "2023-kia-seltos-1-5-ex", make: "Kia", model: "Seltos 1.5 EX", year: 2023, price: 359900, mileage: 18000, location: "Pretoria, Gauteng", bodyType: "suv", transmission: "Automatic", fuel: "Petrol", color: "Silver", images: [], sellerName: "Ayesha D.", sellerPhone: "0765550104", listingType: "sale" },
  { id: "13", slug: "2019-toyota-corolla-cross-hybrid", make: "Toyota", model: "Corolla Cross 1.8 Hybrid", year: 2019, price: 299000, mileage: 89000, location: "Durban, KwaZulu-Natal", bodyType: "suv", transmission: "Automatic", fuel: "Hybrid", color: "Black", images: [], sellerName: "Thabo M.", sellerPhone: "0825550101", listingType: "sale" },
  { id: "14", slug: "2016-audi-a3-1-4t-sportback", make: "Audi", model: "A3 1.4T Sportback", year: 2016, price: 214000, mileage: 134000, location: "Johannesburg, Gauteng", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Grey", images: [], sellerName: "Lerato K.", sellerPhone: "0735550102", listingType: "sale" },
  { id: "15", slug: "2021-nissan-navara-2-5-dci", make: "Nissan", model: "Navara 2.5 dCi", year: 2021, price: 489000, mileage: 59000, location: "Cape Town, Western Cape", bodyType: "bakkie", transmission: "Manual", fuel: "Diesel", color: "Blue", images: [], sellerName: "Pieter V.", sellerPhone: "0845550103", listingType: "sale" },
  { id: "16", slug: "2022-volkswagen-golf-gti", make: "Volkswagen", model: "Golf 8 GTI", year: 2022, price: 699000, mileage: 27000, location: "Sandton, Gauteng", bodyType: "hatchback", transmission: "Automatic", fuel: "Petrol", color: "Red", images: [], sellerName: "Ayesha D.", sellerPhone: "0765550104", listingType: "sale" },
];

export const carsForRent: Car[] = [
  { id: "5", slug: "2023-toyota-fortuner-2-8-gd-6-rent", make: "Toyota", model: "Fortuner 2.8 GD-6", year: 2023, price: 1450, mileage: 24000, location: "Sandton, Gauteng", bodyType: "suv", transmission: "Automatic", fuel: "Diesel", color: "White", images: [], sellerName: "Thabo M.", sellerPhone: "0825550101", listingType: "rent" },
  { id: "6", slug: "2022-hyundai-i20-1-2-rent", make: "Hyundai", model: "i20 1.2 Motion", year: 2022, price: 450, mileage: 38000, location: "Cape Town, Western Cape", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Silver", images: [], sellerName: "Lerato K.", sellerPhone: "0735550102", listingType: "rent" },
  { id: "7", slug: "2021-ford-ranger-wildtrak-rent", make: "Ford", model: "Ranger Wildtrak", year: 2021, price: 1250, mileage: 67000, location: "Bloemfontein, Free State", bodyType: "bakkie", transmission: "Automatic", fuel: "Diesel", color: "Black", images: [], sellerName: "Pieter V.", sellerPhone: "0845550103", listingType: "rent" },
  { id: "8", slug: "2023-kia-picanto-1-0-rent", make: "Kia", model: "Picanto 1.0 LX", year: 2023, price: 380, mileage: 15000, location: "Durban, KwaZulu-Natal", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Grey", images: [], sellerName: "Ayesha D.", sellerPhone: "0765550104", listingType: "rent" },
  { id: "17", slug: "2022-toyota-quantum-2-8-rent", make: "Toyota", model: "Quantum 2.8 GL 14-seater", year: 2022, price: 1800, mileage: 52000, location: "Johannesburg, Gauteng", bodyType: "minibus", transmission: "Manual", fuel: "Diesel", color: "White", images: [], sellerName: "Pieter V.", sellerPhone: "0845550103", listingType: "rent" },
  { id: "18", slug: "2021-mercedes-benz-c200-rent", make: "Mercedes-Benz", model: "C200 AMG Line", year: 2021, price: 1600, mileage: 41000, location: "Cape Town, Western Cape", bodyType: "sedan", transmission: "Automatic", fuel: "Petrol", color: "Black", images: [], sellerName: "Ayesha D.", sellerPhone: "0765550104", listingType: "rent" },
  { id: "19", slug: "2023-suzuki-swift-1-2-rent", make: "Suzuki", model: "Swift 1.2 GL", year: 2023, price: 420, mileage: 19000, location: "Pretoria, Gauteng", bodyType: "hatchback", transmission: "Manual", fuel: "Petrol", color: "Red", images: [], sellerName: "Thabo M.", sellerPhone: "0825550101", listingType: "rent" },
  { id: "20", slug: "2022-volkswagen-tiguan-1-4-tsi-rent", make: "Volkswagen", model: "Tiguan 1.4 TSI", year: 2022, price: 1100, mileage: 36000, location: "Durban, KwaZulu-Natal", bodyType: "suv", transmission: "Automatic", fuel: "Petrol", color: "Grey", images: [], sellerName: "Lerato K.", sellerPhone: "0735550102", listingType: "rent" },
];

// Options used by the search box and the filters
export const makes = [
  "Audi",
  "BMW",
  "Ford",
  "Hyundai",
  "Kia",
  "Mercedes-Benz",
  "Nissan",
  "Suzuki",
  "Toyota",
  "Volkswagen",
];

export const bodyTypes = [
  { label: "SUV", value: "suv" },
  { label: "Hatchback", value: "hatchback" },
  { label: "Sedan", value: "sedan" },
  { label: "Bakkie", value: "bakkie" },
  { label: "Convertible", value: "convertible" },
  { label: "Minibus", value: "minibus" },
];

// Sales are priced in full, rentals per day, so each gets its own choices
export const priceOptions: Record<ListingType, number[]> = {
  sale: [100000, 200000, 300000, 400000, 500000, 750000, 1000000],
  rent: [300, 500, 800, 1200, 2000],
};

// Where each kind of listing lives on the site
export const listingPaths: Record<ListingType, string> = {
  sale: "/cars-for-sale",
  rent: "/cars-for-rent",
};

export const transmissions = ["Manual", "Automatic"];

export const fuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric"];

// Every car on the site, for sale or for rent
export const allCars: Car[] = [...carsForSale, ...carsForRent];

export function getCarBySlug(slug: string): Car | undefined {
  return allCars.find((car) => car.slug === slug);
}

export function getBodyTypeLabel(value: string): string {
  return bodyTypes.find((type) => type.value === value)?.label ?? value;
}

// Other cars of the same kind (sale or rent). Cars with the same make come first.
export function getSimilarCars(car: Car, limit = 4): Car[] {
  return allCars
    .filter((other) => other.id !== car.id && other.listingType === car.listingType)
    .filter((other) => other.make === car.make || other.bodyType === car.bodyType)
    .sort((a, b) => Number(b.make === car.make) - Number(a.make === car.make))
    .slice(0, limit);
}
