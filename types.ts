export interface Dimensions {
  length: number;
  height: number;
  width: number; // Depth of the scaffold
}

export interface ScaffoldPart {
  name: string;
  count: number;
  category: 'Structure' | 'Sécurité' | 'Plancher' | 'Accessoire';
  weightKg: number;
  partId: string; // Used for mapping images/icons
}

export interface CalculationResult {
  parts: ScaffoldPart[];
  totalWeight: number;
  baysLength: number;
  baysDepth: number;
  lifts: number;
}