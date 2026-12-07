/**
 * Equilibrium & Electrolyte Dissociation Engine.
 * Pure mathematical chemistry module — NO DOM, NO Canvas, NO animation state.
 *
 * Supports:
 * - complete_dissociation (e.g., HCl -> H+ + Cl-, NaOH -> Na+ + OH-)
 * - staged_dissociation (e.g., H2SO4 -> H+ + HSO4- -> 2H+ + SO4^2-)
 * - equilibrium_dissociation (weak acid/base using high-school degree of ionization alpha)
 */

import { DEFAULT_TOKEN_SCALE_MOL } from './substances.js';

const EPSILON = 1e-9;

export function roundMol(value, decimals = 4) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function molesToTokens(moles, tokenScaleMol = DEFAULT_TOKEN_SCALE_MOL) {
  if (!Number.isFinite(moles) || moles <= 0) return 0;
  return Math.round(moles / tokenScaleMol);
}

/**
 * Standard dissociation rules for common electrolytes.
 * For weak electrolytes, `defaultAlpha` is the high-school degree of ionization (α).
 */
export const DISSOCIATION_RULES = {
  HCl: {
    model: 'complete_dissociation',
    ions: { H_plus: 1, Cl_minus: 1 },
    alpha: 1.0
  },
  NaOH: {
    model: 'complete_dissociation',
    ions: { Na_plus: 1, OH_minus: 1 },
    alpha: 1.0
  },
  H2SO4: {
    model: 'staged_dissociation',
    stages: [
      {
        reactant: 'H2SO4',
        products: { H_plus: 1, HSO4_minus: 1 },
        alpha: 1.0
      },
      {
        reactant: 'HSO4_minus',
        products: { H_plus: 1, SO4_2minus: 1 },
        alpha: 1.0
      }
    ],
    ions: { H_plus: 2, SO4_2minus: 1 },
    alpha: 1.0
  },
  CH3COOH: {
    model: 'equilibrium_dissociation',
    ions: { H_plus: 1, CH3COO_minus: 1 },
    defaultAlpha: 0.1 // Simplified visual/pedagogical α for MVP (can be overridden per level)
  }
};

/**
 * Calculate dissociation state for a single electrolyte species.
 *
 * @param {string} speciesId
 * @param {number} initialMoles
 * @param {object} options - { alpha?: number, tokenScaleMol?: number, stageMode?: 'full' | 'first_only' }
 * @returns {object} Exact moles, token counts, stage breakdown, and metadata
 */
export function calculateDissociation(speciesId, initialMoles, options = {}) {
  const n0 = Math.max(0, Number(initialMoles) || 0);
  const tokenScaleMol = options.tokenScaleMol ?? DEFAULT_TOKEN_SCALE_MOL;
  const rule = DISSOCIATION_RULES[speciesId];

  if (!rule) {
    // Non-electrolyte or molecular species (no dissociation)
    return {
      speciesId,
      model: 'none',
      alpha: 0,
      initialMoles: roundMol(n0),
      before: { [speciesId]: roundMol(n0) },
      after: { [speciesId]: roundMol(n0) },
      tokensAfter: { [speciesId]: molesToTokens(n0, tokenScaleMol) },
      stages: []
    };
  }

  if (rule.model === 'complete_dissociation') {
    const after = {};
    for (const [ionId, coeff] of Object.entries(rule.ions)) {
      after[ionId] = roundMol(n0 * coeff);
    }
    const tokensAfter = {};
    for (const [id, mol] of Object.entries(after)) {
      tokensAfter[id] = molesToTokens(mol, tokenScaleMol);
    }

    return {
      speciesId,
      model: rule.model,
      alpha: 1.0,
      initialMoles: roundMol(n0),
      before: { [speciesId]: roundMol(n0) },
      after,
      tokensAfter,
      stages: [
        {
          step: 1,
          from: { [speciesId]: roundMol(n0) },
          to: { ...after },
          alpha: 1.0
        }
      ]
    };
  }

  if (rule.model === 'staged_dissociation') {
    const stageMode = options.stageMode ?? 'full';
    const stage1Alpha = rule.stages[0].alpha;
    const stage2Alpha = stageMode === 'first_only' ? 0 : (options.secondStageAlpha ?? rule.stages[1].alpha);

    const h1 = n0 * stage1Alpha;
    const hso4AfterStage1 = n0 * stage1Alpha;
    const h2so4Remaining = n0 * (1 - stage1Alpha);

    const h2 = hso4AfterStage1 * stage2Alpha;
    const so4 = hso4AfterStage1 * stage2Alpha;
    const hso4Remaining = hso4AfterStage1 * (1 - stage2Alpha);

    const after = {};
    if (h2so4Remaining > EPSILON) after[speciesId] = roundMol(h2so4Remaining);
    after.H_plus = roundMol(h1 + h2);
    if (hso4Remaining > EPSILON) after.HSO4_minus = roundMol(hso4Remaining);
    if (so4 > EPSILON) after.SO4_2minus = roundMol(so4);

    const tokensAfter = {};
    for (const [id, mol] of Object.entries(after)) {
      tokensAfter[id] = molesToTokens(mol, tokenScaleMol);
    }

    const stages = [
      {
        step: 1,
        equation: 'H₂SO₄ → H⁺ + HSO₄⁻',
        from: { [speciesId]: roundMol(n0) },
        to: { H_plus: roundMol(h1), HSO4_minus: roundMol(hso4AfterStage1) },
        alpha: stage1Alpha
      }
    ];

    if (stage2Alpha > EPSILON) {
      stages.push({
        step: 2,
        equation: 'HSO₄⁻ ⇌ H⁺ + SO₄²⁻',
        from: { HSO4_minus: roundMol(hso4AfterStage1) },
        to: {
          H_plus: roundMol(h2),
          SO4_2minus: roundMol(so4),
          ...(hso4Remaining > EPSILON ? { HSO4_minus: roundMol(hso4Remaining) } : {})
        },
        alpha: stage2Alpha
      });
    }

    return {
      speciesId,
      model: rule.model,
      alpha: stage1Alpha,
      secondStageAlpha: stage2Alpha,
      initialMoles: roundMol(n0),
      before: { [speciesId]: roundMol(n0) },
      after,
      tokensAfter,
      stages
    };
  }

  // equilibrium_dissociation (high-school degree of ionization α model)
  const alpha = Math.min(1, Math.max(0, options.alpha ?? rule.defaultAlpha ?? 0.05));
  const dissociated = n0 * alpha;
  const undissociated = n0 * (1 - alpha);

  const after = {
    [speciesId]: roundMol(undissociated)
  };
  for (const [ionId, coeff] of Object.entries(rule.ions)) {
    after[ionId] = roundMol(dissociated * coeff);
  }

  const tokensAfter = {};
  for (const [id, mol] of Object.entries(after)) {
    tokensAfter[id] = molesToTokens(mol, tokenScaleMol);
  }

  return {
    speciesId,
    model: rule.model,
    alpha,
    initialMoles: roundMol(n0),
    before: { [speciesId]: roundMol(n0) },
    after,
    tokensAfter,
    stages: [
      {
        step: 1,
        equation: `${speciesId} ⇌ ions (α = ${alpha})`,
        from: { [speciesId]: roundMol(n0) },
        to: { ...after },
        alpha
      }
    ]
  };
}

/**
 * Calculate equilibrium molarity [HA], [H+], [A-] using degree of ionization α.
 * [HA]_eq = C * (1 - α), [H+]_eq = C * α, [A-]_eq = C * α
 */
export function calculateWeakAcidConcentration(initialMolarity, alpha) {
  const c0 = Math.max(0, Number(initialMolarity) || 0);
  const a = Math.min(1, Math.max(0, Number(alpha) || 0));
  return {
    initialMolarity: roundMol(c0),
    alpha: a,
    undissociatedMolarity: roundMol(c0 * (1 - a)),
    hPlusMolarity: roundMol(c0 * a),
    anionMolarity: roundMol(c0 * a)
  };
}
