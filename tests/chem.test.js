import test from 'node:test';
import assert from 'node:assert/strict';

import {
  moleToMass,
  massToMole,
  calculateMolarity,
  runSimulation
} from '../js/reactionEngine.js';
import {
  calculateDissociation,
  calculateWeakAcidConcentration
} from '../js/equilibriumEngine.js';
import {
  validateReactionDefinition,
  validateSimulationConservation
} from '../js/chemistryValidator.js';
import { buildReactionSchedule, PHASE_TYPES } from '../js/reactionScheduler.js';
import { LEVELS } from '../js/levels.js';

test('Mole and mass conversions are accurate', () => {
  assert.equal(moleToMass('H2O', 2.0), 36.0);
  assert.equal(massToMole('Cu', 127.0), 2.0);
  assert.equal(calculateMolarity(0.5, 2.0), 0.25);
});

test('Limiting reagent calculation (2 H2 + O2 -> 2 H2O) conserves atoms and charge', () => {
  const reaction = {
    model: 'stoichiometric_reaction',
    reactants: { H2: 2, O2: 1 },
    products: { H2O: 2 }
  };

  const defValidation = validateReactionDefinition(reaction);
  assert.equal(defValidation.valid, true, defValidation.errors.join('; '));

  // 0.6 mol H2 + 0.5 mol O2 -> H2 is limiting (extent = 0.3), O2 excess = 0.2 mol, H2O = 0.6 mol
  const sim = runSimulation(reaction, { H2: 0.6, O2: 0.5 });

  assert.deepEqual(sim.limitingReagents, ['H2']);
  assert.equal(sim.extent, 0.3);
  assert.equal(sim.after.H2, 0);
  assert.equal(sim.after.O2, 0.2);
  assert.equal(sim.after.H2O, 0.6);

  // Visual Particle Token Model (1 token = 0.1 mol)
  assert.equal(sim.tokensAfter.O2, 2);
  assert.equal(sim.tokensAfter.H2O, 6);

  const conservation = validateSimulationConservation(sim);
  assert.equal(conservation.valid, true, conservation.errors.join('; '));
});

test('H2SO4 staged dissociation yields 2x H+ and 1x SO4^2- with charge conservation', () => {
  const res = calculateDissociation('H2SO4', 0.3, { tokenScaleMol: 0.1 });
  assert.equal(res.model, 'staged_dissociation');
  assert.equal(res.after.H_plus, 0.6);
  assert.equal(res.after.SO4_2minus, 0.3);
  assert.equal(res.tokensAfter.H_plus, 6);
  assert.equal(res.tokensAfter.SO4_2minus, 3);
  assert.equal(res.stages.length, 2);
});

test('Weak acid CH3COOH uses high-school alpha equilibrium model without random iteration', () => {
  const res = calculateDissociation('CH3COOH', 1.0, {
    alpha: 0.1,
    tokenScaleMol: 0.1
  });
  assert.equal(res.model, 'equilibrium_dissociation');
  assert.equal(res.after.CH3COOH, 0.9);
  assert.equal(res.after.H_plus, 0.1);
  assert.equal(res.after.CH3COO_minus, 0.1);
  assert.equal(res.tokensAfter.CH3COOH, 9);
  assert.equal(res.tokensAfter.H_plus, 1);
  assert.equal(res.tokensAfter.CH3COO_minus, 1);

  const conc = calculateWeakAcidConcentration(0.5, 0.04);
  assert.equal(conc.undissociatedMolarity, 0.48);
  assert.equal(conc.hPlusMolarity, 0.02);
  assert.equal(conc.anionMolarity, 0.02);
});

test('Diprotic acid-base neutralization (H2SO4 + 2 NaOH) conserves atoms, charge, and spectator ions', () => {
  const reaction = {
    model: 'neutralization',
    reactants: { H2SO4: 1, NaOH: 2 },
    products: { Na2SO4: 1, H2O: 2 },
    totalVolumeLiters: 1.0
  };

  const defValidation = validateReactionDefinition(reaction);
  assert.equal(defValidation.valid, true, defValidation.errors.join('; '));

  // 0.2 mol H2SO4 (0.4 mol H+) + 0.3 mol NaOH (0.3 mol OH-) -> OH- is limiting
  const sim = runSimulation(reaction, { H2SO4: 0.2, NaOH: 0.3 });

  assert.deepEqual(sim.limitingReagents, ['OH_minus']);
  assert.equal(sim.after.H2O, 0.3);
  assert.equal(sim.after.H_plus, 0.1);
  assert.equal(sim.after.OH_minus, 0);
  assert.equal(sim.spectatorIons.SO4_2minus, 0.2);
  assert.equal(sim.spectatorIons.Na_plus, 0.3);
  assert.equal(sim.concentrations.H_plus, 0.1);

  const conservation = validateSimulationConservation(sim);
  assert.equal(conservation.valid, true, conservation.errors.join('; '));
});

test('Reaction scheduler produces staged pedagogical events ending in exact SimulationState', () => {
  const reaction = {
    model: 'neutralization',
    reactants: { HCl: 1, NaOH: 1 },
    products: { NaCl: 1, H2O: 1 }
  };
  const sim = runSimulation(reaction, { HCl: 0.4, NaOH: 0.4 });
  const schedule = buildReactionSchedule(reaction, sim);

  assert.equal(schedule.length, 4);
  assert.equal(schedule[0].phase, PHASE_TYPES.INITIAL);
  assert.equal(schedule[1].phase, PHASE_TYPES.DISSOCIATION);
  assert.equal(schedule[2].phase, PHASE_TYPES.COLLISION);
  assert.equal(schedule[3].phase, PHASE_TYPES.FINAL);

  assert.deepEqual(schedule[3].snapshotTokens, sim.tokensAfter);
  assert.deepEqual(schedule[3].snapshotMoles, sim.after);
});

test('Weak acid CH3COOH neutralizes 1:1 with strong base NaOH and conserves atoms/charge', () => {
  const reaction = {
    model: 'neutralization',
    reactants: { CH3COOH: 1, NaOH: 1 },
    products: { CH3COONa: 1, H2O: 1 },
    alphaOverrides: { CH3COOH: 0.1 }
  };
  const sim = runSimulation(reaction, { CH3COOH: 0.3, NaOH: 0.3 });
  assert.equal(sim.after.H2O, 0.3);
  assert.equal(sim.after.CH3COOH, 0);
  assert.equal(sim.after.OH_minus, 0);
  assert.equal(sim.after.CH3COO_minus, 0.3);
  assert.equal(sim.after.Na_plus, 0.3);

  const conservation = validateSimulationConservation(sim);
  assert.equal(conservation.valid, true, conservation.errors.join('; '));
});

test('All playable levels pass reaction definition and simulation conservation checks', () => {
  assert.equal(LEVELS.length, 15);
  for (const lvl of LEVELS) {
    const defRes = validateReactionDefinition(lvl.reaction);
    assert.equal(defRes.valid, true, `${lvl.id}: ${defRes.errors.join('; ')}`);

    const sim = runSimulation(lvl.reaction, lvl.targetInputs);
    const consRes = validateSimulationConservation(sim);
    assert.equal(consRes.valid, true, `${lvl.id}: ${consRes.errors.join('; ')}`);

    const schedule = buildReactionSchedule(lvl.reaction, sim);
    assert.ok(schedule.length >= 2, `${lvl.id} should have >= 2 phases`);
    assert.deepEqual(schedule[schedule.length - 1].snapshotTokens, sim.tokensAfter);
  }
});
