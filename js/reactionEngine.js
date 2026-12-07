/**
 * Core Chemistry Reaction & Stoichiometry Engine.
 * Pure mathematical chemistry module — NO DOM, NO Canvas, NO animation state.
 *
 * Supports:
 * - Mole & Mass Conversion
 * - Molar Concentration (M = mol / L)
 * - Stoichiometric Reaction & Limiting Reagent Calculation
 * - Complete / Staged / Equilibrium Dissociation (via equilibriumEngine)
 * - Acid-Base Neutralization & Spectator Ion Conservation
 */

import { SUBSTANCES, AVOGADRO_CONSTANT, DEFAULT_TOKEN_SCALE_MOL } from './substances.js';
import {
  calculateDissociation,
  molesToTokens,
  roundMol
} from './equilibriumEngine.js';

const EPSILON = 1e-9;

export function moleToMass(speciesId, moles) {
  const sub = SUBSTANCES[speciesId];
  if (!sub) throw new Error(`Unknown substance: ${speciesId}`);
  return roundMol((Number(moles) || 0) * sub.molarMass);
}

export function massToMole(speciesId, grams) {
  const sub = SUBSTANCES[speciesId];
  if (!sub) throw new Error(`Unknown substance: ${speciesId}`);
  return roundMol((Number(grams) || 0) / sub.molarMass);
}

export function molesToParticleCount(moles) {
  return (Number(moles) || 0) * AVOGADRO_CONSTANT;
}

export function calculateMolarity(moles, volumeLiters) {
  const v = Number(volumeLiters);
  if (!Number.isFinite(v) || v <= 0) return 0;
  return roundMol((Number(moles) || 0) / v);
}

export function molesFromMolarity(molarity, volumeLiters) {
  return roundMol((Number(molarity) || 0) * (Number(volumeLiters) || 0));
}

function buildTokenMap(moleMap, tokenScaleMol) {
  const tokens = {};
  for (const [id, mol] of Object.entries(moleMap)) {
    const count = molesToTokens(mol, tokenScaleMol);
    if (count > 0) {
      tokens[id] = count;
    }
  }
  return tokens;
}

/**
 * Pure stoichiometric reaction: sum(r_i * R_i) -> sum(p_j * P_j)
 * Determines limiting reagent, reaction extent, remaining reactants, and products.
 */
export function calculateStoichiometricReaction(reaction, inputMoles, options = {}) {
  const tokenScaleMol = options.tokenScaleMol ?? DEFAULT_TOKEN_SCALE_MOL;
  const reactants = reaction.reactants || {};
  const products = reaction.products || {};

  const before = {};
  const extents = {};

  for (const [id, coeff] of Object.entries(reactants)) {
    const mol = Math.max(0, Number(inputMoles[id]) || 0);
    before[id] = roundMol(mol);
    extents[id] = mol / coeff;
  }

  const extentValues = Object.values(extents);
  const extent = extentValues.length > 0 ? Math.min(...extentValues) : 0;

  const limitingReagents = [];
  if (extent > EPSILON || Object.values(before).some((v) => v > EPSILON)) {
    for (const [id, ext] of Object.entries(extents)) {
      if (Math.abs(ext - extent) <= EPSILON) {
        limitingReagents.push(id);
      }
    }
  }

  const consumed = {};
  const remaining = {};
  const after = {};

  for (const [id, coeff] of Object.entries(reactants)) {
    const used = extent * coeff;
    const rem = Math.max(0, before[id] - used);
    consumed[id] = roundMol(used);
    remaining[id] = roundMol(rem);
    if (rem > EPSILON) {
      after[id] = roundMol(rem);
    } else {
      after[id] = 0;
    }
  }

  const produced = {};
  for (const [id, coeff] of Object.entries(products)) {
    const prod = extent * coeff;
    produced[id] = roundMol(prod);
    after[id] = roundMol((after[id] || 0) + prod);
  }

  return {
    model: 'stoichiometric_reaction',
    tokenScaleMol,
    before,
    dissociated: { ...before },
    after,
    consumed,
    remaining,
    produced,
    extent: roundMol(extent),
    limitingReagents,
    spectatorIons: {},
    tokensBefore: buildTokenMap(before, tokenScaleMol),
    tokensDissociated: buildTokenMap(before, tokenScaleMol),
    tokensAfter: buildTokenMap(after, tokenScaleMol)
  };
}

/**
 * Pure dissociation simulation (e.g., Chapter 5: HCl, H2SO4, CH3COOH).
 */
export function calculateElectrolyteSystem(reaction, inputMoles, options = {}) {
  const tokenScaleMol = options.tokenScaleMol ?? DEFAULT_TOKEN_SCALE_MOL;
  const before = {};
  const after = {};
  const dissociationDetails = {};

  for (const [id, molRaw] of Object.entries(inputMoles)) {
    const mol = Math.max(0, Number(molRaw) || 0);
    before[id] = roundMol(mol);
    const res = calculateDissociation(id, mol, {
      alpha: options.alpha?.[id] ?? reaction.alphaOverrides?.[id],
      stageMode: options.stageMode ?? reaction.stageMode,
      secondStageAlpha: options.secondStageAlpha ?? reaction.secondStageAlpha,
      tokenScaleMol
    });
    dissociationDetails[id] = res;
    for (const [speciesId, speciesMol] of Object.entries(res.after)) {
      after[speciesId] = roundMol((after[speciesId] || 0) + speciesMol);
    }
  }

  return {
    model: reaction.model || 'dissociation',
    tokenScaleMol,
    before,
    dissociated: { ...after },
    after,
    consumed: {},
    remaining: {},
    produced: { ...after },
    dissociationDetails,
    limitingReagents: [],
    spectatorIons: {},
    tokensBefore: buildTokenMap(before, tokenScaleMol),
    tokensDissociated: buildTokenMap(after, tokenScaleMol),
    tokensAfter: buildTokenMap(after, tokenScaleMol)
  };
}

/**
 * Acid-base neutralization simulation:
 * 1. Dissociate acid and base reactants into ions.
 * 2. Neutralize H+ + OH- -> H2O (1:1 stoichiometry).
 * 3. Preserve spectator ions and compute remaining H+ or OH-.
 */
export function calculateNeutralization(reaction, inputMoles, options = {}) {
  const tokenScaleMol = options.tokenScaleMol ?? DEFAULT_TOKEN_SCALE_MOL;
  const reactants = reaction.reactants || {};
  const before = {};
  const dissociated = {};
  const dissociationDetails = {};

  for (const id of Object.keys(reactants)) {
    const mol = Math.max(0, Number(inputMoles[id]) || 0);
    before[id] = roundMol(mol);
    const res = calculateDissociation(id, mol, {
      alpha: options.alpha?.[id] ?? reaction.alphaOverrides?.[id],
      tokenScaleMol
    });
    dissociationDetails[id] = res;
    for (const [ionId, ionMol] of Object.entries(res.after)) {
      dissociated[ionId] = roundMol((dissociated[ionId] || 0) + ionMol);
    }
  }

  const hPlusAvailable = dissociated.H_plus || 0;
  const ohMinusAvailable = dissociated.OH_minus || 0;
  const freeNeutralized = Math.min(hPlusAvailable, ohMinusAvailable);

  let ohRemaining = Math.max(0, ohMinusAvailable - freeNeutralized);
  const weakAcidRemaining = dissociated.CH3COOH || 0;
  const weakAcidNeutralized = Math.min(weakAcidRemaining, ohRemaining);
  ohRemaining = Math.max(0, ohRemaining - weakAcidNeutralized);

  const totalNeutralizedMoles = freeNeutralized + weakAcidNeutralized;

  const limitingReagents = [];
  const totalAcidEquiv = hPlusAvailable + weakAcidRemaining;
  if (totalAcidEquiv > EPSILON || ohMinusAvailable > EPSILON) {
    if (Math.abs(totalAcidEquiv - ohMinusAvailable) <= EPSILON) {
      limitingReagents.push('H_plus', 'OH_minus');
    } else if (totalAcidEquiv < ohMinusAvailable) {
      limitingReagents.push('H_plus');
    } else {
      limitingReagents.push('OH_minus');
    }
  }

  const after = {};
  const spectatorIons = {};

  for (const [speciesId, mol] of Object.entries(dissociated)) {
    if (speciesId === 'H_plus') {
      after.H_plus = roundMol(Math.max(0, mol - freeNeutralized));
    } else if (speciesId === 'OH_minus') {
      after.OH_minus = roundMol(ohRemaining);
    } else if (speciesId === 'CH3COOH') {
      after.CH3COOH = roundMol(Math.max(0, mol - weakAcidNeutralized));
    } else if (speciesId === 'CH3COO_minus') {
      after.CH3COO_minus = roundMol(mol + weakAcidNeutralized);
    } else {
      after[speciesId] = roundMol(mol);
      if (SUBSTANCES[speciesId]?.kind === 'ion') {
        spectatorIons[speciesId] = roundMol(mol);
      }
    }
  }

  if (weakAcidNeutralized > EPSILON && after.CH3COO_minus === undefined) {
    after.CH3COO_minus = roundMol(weakAcidNeutralized);
  }

  after.H2O = roundMol(totalNeutralizedMoles);

  const totalVolumeL = options.volumeLiters ?? reaction.totalVolumeLiters ?? null;
  const concentrations = {};
  if (totalVolumeL && totalVolumeL > 0) {
    for (const [speciesId, mol] of Object.entries(after)) {
      if (speciesId !== 'H2O') {
        concentrations[speciesId] = calculateMolarity(mol, totalVolumeL);
      }
    }
  }

  return {
    model: 'neutralization',
    tokenScaleMol,
    before,
    dissociated,
    after,
    consumed: {
      H_plus: roundMol(totalNeutralizedMoles),
      OH_minus: roundMol(totalNeutralizedMoles)
    },
    remaining: {
      H_plus: after.H_plus || 0,
      OH_minus: after.OH_minus || 0
    },
    produced: {
      H2O: roundMol(totalNeutralizedMoles)
    },
    extent: roundMol(totalNeutralizedMoles),
    limitingReagents,
    spectatorIons,
    dissociationDetails,
    totalVolumeLiters: totalVolumeL,
    concentrations,
    tokensBefore: buildTokenMap(before, tokenScaleMol),
    tokensDissociated: buildTokenMap(dissociated, tokenScaleMol),
    tokensAfter: buildTokenMap(after, tokenScaleMol)
  };
}

/**
 * Unified simulation dispatcher for a level's reaction definition.
 */
export function runSimulation(reaction, inputMoles, options = {}) {
  if (!reaction) {
    throw new Error('Missing reaction configuration');
  }
  const model = reaction.model || 'stoichiometric_reaction';

  if (model === 'mole_counting') {
    const tokenScaleMol = options.tokenScaleMol ?? DEFAULT_TOKEN_SCALE_MOL;
    const before = {};
    for (const id of Object.keys(reaction.reactants || {})) {
      before[id] = roundMol(Math.max(0, Number(inputMoles[id]) || 0));
    }
    return {
      model: 'mole_counting',
      tokenScaleMol,
      before,
      dissociated: { ...before },
      after: { ...before },
      consumed: {},
      remaining: { ...before },
      produced: {},
      extent: 0,
      limitingReagents: [],
      spectatorIons: {},
      tokensBefore: buildTokenMap(before, tokenScaleMol),
      tokensDissociated: buildTokenMap(before, tokenScaleMol),
      tokensAfter: buildTokenMap(before, tokenScaleMol)
    };
  }

  if (
    model === 'complete_dissociation' ||
    model === 'staged_dissociation' ||
    model === 'equilibrium_dissociation'
  ) {
    return calculateElectrolyteSystem(reaction, inputMoles, options);
  }

  if (model === 'neutralization') {
    return calculateNeutralization(reaction, inputMoles, options);
  }

  return calculateStoichiometricReaction(reaction, inputMoles, options);
}
