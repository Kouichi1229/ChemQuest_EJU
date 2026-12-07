/**
 * Chemistry Data & Conservation Validator.
 * Pure JS module — NO DOM, NO Canvas.
 *
 * Validates:
 * 1. Substance Reference Validation
 * 2. Atom Conservation
 * 3. Charge Conservation
 * 4. Coefficient Validation
 * 5. Reaction Condition Validation
 */

import { SUBSTANCES } from './substances.js';

const EPSILON = 1e-6;

/**
 * Sum atoms and total charge for a map of { speciesId: amount }.
 */
export function tallyAtomsAndCharge(speciesMap) {
  const atoms = {};
  let totalCharge = 0;

  for (const [id, amount] of Object.entries(speciesMap || {})) {
    const sub = SUBSTANCES[id];
    if (!sub) {
      throw new Error(`Unknown substance reference: ${id}`);
    }
    const qty = Number(amount) || 0;
    totalCharge += (sub.charge || 0) * qty;
    for (const [element, count] of Object.entries(sub.atoms || {})) {
      atoms[element] = (atoms[element] || 0) + count * qty;
    }
  }

  return { atoms, totalCharge };
}

/**
 * Validate a chemical reaction definition (reactants -> products).
 * Returns { valid: boolean, errors: string[] }
 */
export function validateReactionDefinition(reaction) {
  const errors = [];
  if (!reaction || typeof reaction !== 'object') {
    return { valid: false, errors: ['Reaction definition must be an object.'] };
  }

  const validModels = [
    'mole_counting',
    'stoichiometric_reaction',
    'complete_dissociation',
    'staged_dissociation',
    'equilibrium_dissociation',
    'neutralization'
  ];

  if (!validModels.includes(reaction.model)) {
    errors.push(`Unsupported reaction model: ${reaction.model}`);
  }

  const reactants = reaction.reactants || {};
  const products = reaction.products || {};

  // 1. Substance Reference & 4. Coefficient Validation
  for (const [id, coeff] of Object.entries(reactants)) {
    if (!SUBSTANCES[id]) {
      errors.push(`Unknown reactant substance: ${id}`);
    }
    if (!Number.isFinite(coeff) || coeff <= 0) {
      errors.push(`Invalid reactant coefficient for ${id}: ${coeff}`);
    }
  }

  for (const [id, coeff] of Object.entries(products)) {
    if (!SUBSTANCES[id]) {
      errors.push(`Unknown product substance: ${id}`);
    }
    if (!Number.isFinite(coeff) || coeff <= 0) {
      errors.push(`Invalid product coefficient for ${id}: ${coeff}`);
    }
  }

  // 5. Reaction Condition Validation
  if (reaction.alphaOverrides) {
    for (const [id, alpha] of Object.entries(reaction.alphaOverrides)) {
      if (!SUBSTANCES[id]) {
        errors.push(`Unknown substance in alphaOverrides: ${id}`);
      }
      if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
        errors.push(`Invalid degree of ionization alpha for ${id}: ${alpha}`);
      }
    }
  }

  if (reaction.totalVolumeLiters !== undefined && reaction.totalVolumeLiters !== null) {
    if (!Number.isFinite(reaction.totalVolumeLiters) || reaction.totalVolumeLiters <= 0) {
      errors.push(`Invalid totalVolumeLiters: ${reaction.totalVolumeLiters}`);
    }
  }

  // 2. Atom Conservation & 3. Charge Conservation (for reactions with defined products)
  if (Object.keys(products).length > 0 && errors.length === 0) {
    const left = tallyAtomsAndCharge(reactants);
    const right = tallyAtomsAndCharge(products);

    const allElements = new Set([
      ...Object.keys(left.atoms),
      ...Object.keys(right.atoms)
    ]);

    for (const el of allElements) {
      const lCount = left.atoms[el] || 0;
      const rCount = right.atoms[el] || 0;
      if (Math.abs(lCount - rCount) > EPSILON) {
        errors.push(`Atom conservation failed for ${el}: reactants=${lCount}, products=${rCount}`);
      }
    }

    if (Math.abs(left.totalCharge - right.totalCharge) > EPSILON) {
      errors.push(
        `Charge conservation failed: reactants=${left.totalCharge}, products=${right.totalCharge}`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate a SimulationState output to guarantee atom & charge conservation
 * between before and after states.
 */
export function validateSimulationConservation(simState) {
  const errors = [];
  if (!simState || !simState.before || !simState.after) {
    return { valid: false, errors: ['Invalid SimulationState'] };
  }

  const beforeTally = tallyAtomsAndCharge(simState.before);
  const afterTally = tallyAtomsAndCharge(simState.after);

  const allElements = new Set([
    ...Object.keys(beforeTally.atoms),
    ...Object.keys(afterTally.atoms)
  ]);

  for (const el of allElements) {
    const b = beforeTally.atoms[el] || 0;
    const a = afterTally.atoms[el] || 0;
    if (Math.abs(b - a) > EPSILON) {
      errors.push(`Simulation atom conservation failed for ${el}: before=${b}, after=${a}`);
    }
  }

  if (Math.abs(beforeTally.totalCharge - afterTally.totalCharge) > EPSILON) {
    errors.push(
      `Simulation charge conservation failed: before=${beforeTally.totalCharge}, after=${afterTally.totalCharge}`
    );
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
