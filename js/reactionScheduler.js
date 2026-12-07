/**
 * Staged Pedagogical Reaction Event Scheduler.
 * Pure JS module — NO DOM, NO Canvas.
 *
 * Converts a pre-calculated SimulationState into a deterministic sequence of
 * pedagogical phases so that Play, Pause, Step Forward, Replay, and Speed Control
 * stay 100% synchronized with the mathematical chemistry model.
 */

export const PHASE_TYPES = {
  INITIAL: 'INITIAL',
  DISSOCIATION: 'DISSOCIATION',
  COLLISION: 'COLLISION',
  FINAL: 'FINAL'
};

/**
 * Build staged pedagogical events from a SimulationState.
 *
 * @param {object} reaction - Reaction config from level
 * @param {object} simState - Output from reactionEngine.runSimulation
 * @returns {Array<object>} Ordered list of phase events
 */
export function buildReactionSchedule(reaction, simState) {
  const events = [];
  const model = simState.model;

  // Phase 1: Initial State (Reactants added to vessel)
  events.push({
    stepIndex: 0,
    phase: PHASE_TYPES.INITIAL,
    labelKey: 'phase_initial',
    durationMs: 700,
    snapshotTokens: { ...simState.tokensBefore },
    snapshotMoles: { ...simState.before },
    transitions: []
  });

  if (model === 'mole_counting') {
    events.push({
      stepIndex: 1,
      phase: PHASE_TYPES.FINAL,
      labelKey: 'phase_final_counting',
      durationMs: 600,
      snapshotTokens: { ...simState.tokensAfter },
      snapshotMoles: { ...simState.after },
      transitions: []
    });
    return events;
  }

  // Phase 2: Dissociation (for electrolytes & acid-base neutralization)
  if (
    model === 'complete_dissociation' ||
    model === 'staged_dissociation' ||
    model === 'equilibrium_dissociation' ||
    model === 'neutralization'
  ) {
    const dissociationTransitions = [];
    if (simState.dissociationDetails) {
      for (const [parentId, detail] of Object.entries(simState.dissociationDetails)) {
        const parentTokens = simState.tokensBefore[parentId] || 0;
        if (parentTokens <= 0) continue;

        if (detail.model === 'equilibrium_dissociation') {
          // Only a fraction α dissociates; remaining stay intact
          const hTokens = detail.tokensAfter.H_plus || 0;
          const anionId = Object.keys(detail.tokensAfter).find(
            (k) => k !== parentId && k !== 'H_plus'
          );
          if (hTokens > 0 && anionId) {
            dissociationTransitions.push({
              type: 'partial_dissociate',
              from: parentId,
              to: ['H_plus', anionId],
              splitCount: hTokens
            });
          }
        } else {
          const ionIds = Object.keys(detail.tokensAfter).filter(
            (k) => (detail.tokensAfter[k] || 0) > 0
          );
          dissociationTransitions.push({
            type: 'dissociate',
            from: parentId,
            to: ionIds,
            parentCount: parentTokens,
            targetTokens: { ...detail.tokensAfter }
          });
        }
      }
    }

    events.push({
      stepIndex: events.length,
      phase: PHASE_TYPES.DISSOCIATION,
      labelKey:
        model === 'equilibrium_dissociation'
          ? 'phase_equilibrium_dissociation'
          : 'phase_dissociation',
      durationMs: 1100,
      snapshotTokens: { ...simState.tokensDissociated },
      snapshotMoles: { ...simState.dissociated },
      transitions: dissociationTransitions
    });
  }

  // Phase 3: Guided Collision / Neutralization / Reaction
  if (model === 'stoichiometric_reaction') {
    const reactantCoeffs = reaction.reactants || {};
    const productCoeffs = reaction.products || {};
    const tokenScale = simState.tokenScaleMol || 0.1;
    const extentTokens = Math.round((simState.extent || 0) / tokenScale);

    events.push({
      stepIndex: events.length,
      phase: PHASE_TYPES.COLLISION,
      labelKey: 'phase_collision_reaction',
      durationMs: 1400,
      snapshotTokens: { ...simState.tokensAfter },
      snapshotMoles: { ...simState.after },
      transitions:
        extentTokens > 0
          ? [
              {
                type: 'collide_react',
                reactants: reactantCoeffs,
                products: productCoeffs,
                reactionEvents: extentTokens
              }
            ]
          : []
    });
  } else if (model === 'neutralization') {
    const tokenScale = simState.tokenScaleMol || 0.1;
    const neutralizedTokens = Math.round((simState.consumed?.H_plus || 0) / tokenScale);

    events.push({
      stepIndex: events.length,
      phase: PHASE_TYPES.COLLISION,
      labelKey: 'phase_collision_neutralization',
      durationMs: 1400,
      snapshotTokens: { ...simState.tokensAfter },
      snapshotMoles: { ...simState.after },
      transitions:
        neutralizedTokens > 0
          ? [
              {
                type: 'collide_neutralize',
                reactants: { H_plus: 1, OH_minus: 1 },
                products: { H2O: 1 },
                reactionEvents: neutralizedTokens
              }
            ]
          : []
    });
  }

  // Phase 4: Final Equilibrium / Result State (100% synced with simState.tokensAfter)
  events.push({
    stepIndex: events.length,
    phase: PHASE_TYPES.FINAL,
    labelKey:
      model === 'equilibrium_dissociation' ? 'phase_final_equilibrium' : 'phase_final',
    durationMs: 600,
    snapshotTokens: { ...simState.tokensAfter },
    snapshotMoles: { ...simState.after },
    transitions: []
  });

  return events;
}
