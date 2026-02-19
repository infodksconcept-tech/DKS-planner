import { Dimensions, CalculationResult, ScaffoldPart } from '../types';

const BAY_LENGTH = 3.0;
const BAY_WIDTH = 1.0;
const LIFT_HEIGHT = 2.0;

export const calculateScaffold = (dims: Dimensions): CalculationResult => {
  const baysLength = Math.max(1, Math.ceil(dims.length / BAY_LENGTH));
  const baysDepth = Math.max(1, Math.ceil(dims.width / BAY_WIDTH));
  const lifts = Math.max(1, Math.ceil(dims.height / LIFT_HEIGHT));

  const parts: ScaffoldPart[] = [];

  const numStandardsLength = baysLength + 1;
  const numStandardsDepth = baysDepth + 1;
  const totalStandardsPerLift = numStandardsLength * numStandardsDepth;
  
  parts.push({
    partId: 'base-jack',
    name: "Socle de réglage (Vérin) - 60cm",
    count: totalStandardsPerLift,
    category: 'Structure',
    weightKg: 3.6
  });

  parts.push({
    partId: 'standard',
    name: `Montant DKS Vertical ${LIFT_HEIGHT}m`,
    count: totalStandardsPerLift * lifts,
    category: 'Structure',
    weightKg: 10.4
  });

  parts.push({
    partId: 'ledger',
    name: `Lisse Horizontale ${BAY_LENGTH}m`,
    count: baysLength * numStandardsDepth * lifts,
    category: 'Structure',
    weightKg: 8.8
  });

  parts.push({
    partId: 'transom',
    name: `Traverse de pontage ${BAY_WIDTH}m`,
    count: baysDepth * numStandardsLength * lifts,
    category: 'Structure',
    weightKg: 3.4
  });

  parts.push({
    partId: 'diagonal',
    name: "Diagonale de contreventement",
    count: baysLength * lifts,
    category: 'Sécurité',
    weightKg: 9.2
  });

  parts.push({
    partId: 'deck',
    name: `Plancher Acier DKS ${BAY_LENGTH}m`,
    count: baysLength * baysDepth * lifts * 3,
    category: 'Plancher',
    weightKg: 18.5
  });

  parts.push({
    partId: 'guardrail',
    name: "Garde-corps de sécurité",
    count: (baysLength * 2) + (baysDepth * 2),
    category: 'Sécurité',
    weightKg: 11.5
  });
  
  parts.push({
    partId: 'toeboard',
    name: `Plinthe bois DKS ${BAY_LENGTH}m`,
    count: baysLength * lifts,
    category: 'Sécurité',
    weightKg: 4.5
  });

  const totalWeight = parts.reduce((sum, part) => sum + (part.count * part.weightKg), 0);

  return {
    parts,
    totalWeight,
    baysLength,
    baysDepth,
    lifts
  };
};