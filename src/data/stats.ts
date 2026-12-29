import { categories, type CategoryId } from "./categories";
import { getCategory } from "./categories";
import { photos } from "./photos";
import { vehicles, type Vehicle } from "./vehicles";

export interface ArchiveStats {
  vehicles: number;
  manufacturers: number;
  countries: number;
  decades: number;
  photos: number;
  categories: number;
  productionRange: {
    start: number;
    end: number;
  };
}

export function getArchiveStats(): ArchiveStats {
  const manufacturers = new Set(vehicles.map((v) => v.manufacturer));
  const countries = new Set(vehicles.map((v) => v.country));
  const decades = new Set(vehicles.map((v) => Math.floor(v.productionStart / 10)));
  const photoCount = Object.values(photos).reduce(
    (sum, set) => sum + 1 + set.gallery.length,
    0,
  );
  return {
    vehicles: vehicles.length,
    manufacturers: manufacturers.size,
    countries: countries.size,
    decades: decades.size,
    photos: photoCount,
    categories: categories.length,
    productionRange: {
      start: Math.min(...vehicles.map((v) => v.productionStart)),
      end: Math.max(...vehicles.map((v) => v.productionEnd)),
    },
  };
}

export interface CategorySummary {
  id: CategoryId;
  count: number;
  vehicles: Vehicle[];
}

export function getCategorySummaries(): CategorySummary[] {
  return categories.map((c) => {
    const list = vehicles.filter((v) => v.categories.includes(c.id));
    return { id: c.id, count: list.length, vehicles: list };
  });
}

export function getVehiclesByCategory(id: CategoryId): Vehicle[] {
  return vehicles.filter((v) => v.categories.includes(id));
}

export function getCategoryName(id: CategoryId): string {
  return getCategory(id).name;
}

export function getArchiveNeighbours(slug: string): {
  prev: Vehicle;
  next: Vehicle;
} {
  const index = vehicles.findIndex((v) => v.slug === slug);
  const safe = index < 0 ? 0 : index;
  return {
    prev: vehicles[(safe - 1 + vehicles.length) % vehicles.length],
    next: vehicles[(safe + 1) % vehicles.length],
  };
}

export function getManufacturers(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.manufacturer))).sort((a, b) =>
    a.localeCompare(b),
  );
}

export function getCountries(): string[] {
  return Array.from(new Set(vehicles.map((v) => v.country))).sort((a, b) =>
    a.localeCompare(b),
  );
}

export function getDecades(): { value: number; label: string }[] {
  const set = new Set(vehicles.map((v) => Math.floor(v.productionStart / 10) * 10));
  return Array.from(set)
    .sort((a, b) => a - b)
    .map((value) => ({ value, label: `${value}an` }));
}
