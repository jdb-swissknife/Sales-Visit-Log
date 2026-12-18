export interface BusinessSeed {
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  sector: string;
  rating?: number;
  reviewCount?: number;
  mapsUrl?: string;
  priority: "high" | "medium" | "low";
  routeDay?: number;
  isBonus: boolean;
  buildingGroup?: string | null;
  callType?: "walk_in" | "cold_call";
  notes?: string;
  latitude?: number;
  longitude?: number;
}
