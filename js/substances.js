/**
 * Pure substance and ion registry.
 * Stores chemical formulas, molar mass (g/mol), atom counts, formal charge,
 * electrolyte metadata, and visual token styling.
 * Zero DOM or Canvas dependencies.
 */

export const SUBSTANCES = {
  H2: {
    id: 'H2',
    formula: 'H₂',
    molarMass: 2.0,
    atoms: { H: 2 },
    charge: 0,
    color: '#e2e8f0',
    radius: 11,
    kind: 'molecule'
  },
  O2: {
    id: 'O2',
    formula: 'O₂',
    molarMass: 32.0,
    atoms: { O: 2 },
    charge: 0,
    color: '#ef4444',
    radius: 14,
    kind: 'molecule'
  },
  H2O: {
    id: 'H2O',
    formula: 'H₂O',
    molarMass: 18.0,
    atoms: { H: 2, O: 1 },
    charge: 0,
    color: '#38bdf8',
    radius: 13,
    kind: 'molecule'
  },
  Cu: {
    id: 'Cu',
    formula: 'Cu',
    molarMass: 63.5,
    atoms: { Cu: 1 },
    charge: 0,
    color: '#f97316',
    radius: 15,
    kind: 'atom'
  },
  C: {
    id: 'C',
    formula: 'C',
    molarMass: 12.0,
    atoms: { C: 1 },
    charge: 0,
    color: '#94a3b8',
    radius: 13,
    kind: 'atom'
  },
  CO2: {
    id: 'CO2',
    formula: 'CO₂',
    molarMass: 44.0,
    atoms: { C: 1, O: 2 },
    charge: 0,
    color: '#a855f7',
    radius: 15,
    kind: 'molecule'
  },
  HCl: {
    id: 'HCl',
    formula: 'HCl',
    molarMass: 36.5,
    atoms: { H: 1, Cl: 1 },
    charge: 0,
    color: '#22c55e',
    radius: 14,
    kind: 'strong_acid'
  },
  H2SO4: {
    id: 'H2SO4',
    formula: 'H₂SO₄',
    molarMass: 98.0,
    atoms: { H: 2, S: 1, O: 4 },
    charge: 0,
    color: '#eab308',
    radius: 17,
    kind: 'strong_acid'
  },
  HSO4_minus: {
    id: 'HSO4_minus',
    formula: 'HSO₄⁻',
    molarMass: 97.0,
    atoms: { H: 1, S: 1, O: 4 },
    charge: -1,
    color: '#f59e0b',
    radius: 16,
    kind: 'ion'
  },
  CH3COOH: {
    id: 'CH3COOH',
    formula: 'CH₃COOH',
    molarMass: 60.0,
    atoms: { C: 2, H: 4, O: 2 },
    charge: 0,
    color: '#fb923c',
    radius: 16,
    kind: 'weak_acid'
  },
  NaOH: {
    id: 'NaOH',
    formula: 'NaOH',
    molarMass: 40.0,
    atoms: { Na: 1, O: 1, H: 1 },
    charge: 0,
    color: '#3b82f6',
    radius: 15,
    kind: 'strong_base'
  },
  H_plus: {
    id: 'H_plus',
    formula: 'H⁺',
    molarMass: 1.0,
    atoms: { H: 1 },
    charge: 1,
    color: '#f43f5e',
    radius: 9,
    kind: 'ion'
  },
  OH_minus: {
    id: 'OH_minus',
    formula: 'OH⁻',
    molarMass: 17.0,
    atoms: { O: 1, H: 1 },
    charge: -1,
    color: '#06b6d4',
    radius: 12,
    kind: 'ion'
  },
  Cl_minus: {
    id: 'Cl_minus',
    formula: 'Cl⁻',
    molarMass: 35.5,
    atoms: { Cl: 1 },
    charge: -1,
    color: '#4ade80',
    radius: 13,
    kind: 'ion'
  },
  SO4_2minus: {
    id: 'SO4_2minus',
    formula: 'SO₄²⁻',
    molarMass: 96.0,
    atoms: { S: 1, O: 4 },
    charge: -2,
    color: '#facc15',
    radius: 16,
    kind: 'ion'
  },
  CH3COO_minus: {
    id: 'CH3COO_minus',
    formula: 'CH₃COO⁻',
    molarMass: 59.0,
    atoms: { C: 2, H: 3, O: 2 },
    charge: -1,
    color: '#fdba74',
    radius: 15,
    kind: 'ion'
  },
  Na_plus: {
    id: 'Na_plus',
    formula: 'Na⁺',
    molarMass: 23.0,
    atoms: { Na: 1 },
    charge: 1,
    color: '#60a5fa',
    radius: 12,
    kind: 'ion'
  },
  NaCl: {
    id: 'NaCl',
    formula: 'NaCl',
    molarMass: 58.5,
    atoms: { Na: 1, Cl: 1 },
    charge: 0,
    color: '#818cf8',
    radius: 15,
    kind: 'salt'
  },
  Na2SO4: {
    id: 'Na2SO4',
    formula: 'Na₂SO₄',
    molarMass: 142.0,
    atoms: { Na: 2, S: 1, O: 4 },
    charge: 0,
    color: '#c084fc',
    radius: 17,
    kind: 'salt'
  },
  CH3COONa: {
    id: 'CH3COONa',
    formula: 'CH₃COONa',
    molarMass: 82.0,
    atoms: { C: 2, H: 3, O: 2, Na: 1 },
    charge: 0,
    color: '#fb7185',
    radius: 17,
    kind: 'salt'
  },
  C3H8: {
    id: 'C3H8',
    formula: 'C₃H₈',
    molarMass: 44.0,
    atoms: { C: 3, H: 8 },
    charge: 0,
    color: '#34d399',
    radius: 17,
    kind: 'molecule'
  },
  N2: {
    id: 'N2',
    formula: 'N₂',
    molarMass: 28.0,
    atoms: { N: 2 },
    charge: 0,
    color: '#60a5fa',
    radius: 14,
    kind: 'molecule'
  },
  NH3: {
    id: 'NH3',
    formula: 'NH₃',
    molarMass: 17.0,
    atoms: { N: 1, H: 3 },
    charge: 0,
    color: '#2dd4bf',
    radius: 14,
    kind: 'molecule'
  },
  CaCO3: {
    id: 'CaCO3',
    formula: 'CaCO₃',
    molarMass: 100.0,
    atoms: { Ca: 1, C: 1, O: 3 },
    charge: 0,
    color: '#cbd5e1',
    radius: 17,
    kind: 'salt'
  },
  CaCl2: {
    id: 'CaCl2',
    formula: 'CaCl₂',
    molarMass: 111.0,
    atoms: { Ca: 1, Cl: 2 },
    charge: 0,
    color: '#94a3b8',
    radius: 16,
    kind: 'salt'
  },
  CaSO4: {
    id: 'CaSO4',
    formula: 'CaSO₄',
    molarMass: 136.1,
    atoms: { Ca: 1, S: 1, O: 4 },
    charge: 0,
    color: '#e2e8f0',
    radius: 16,
    kind: 'salt'
  },
  CaO: {
    id: 'CaO',
    formula: 'CaO',
    molarMass: 56.0,
    atoms: { Ca: 1, O: 1 },
    charge: 0,
    color: '#f8fafc',
    radius: 15,
    kind: 'salt'
  },
  Mg: {
    id: 'Mg',
    formula: 'Mg',
    molarMass: 24.3,
    atoms: { Mg: 1 },
    charge: 0,
    color: '#e2e8f0',
    radius: 14,
    kind: 'atom'
  },
  MgO: {
    id: 'MgO',
    formula: 'MgO',
    molarMass: 40.3,
    atoms: { Mg: 1, O: 1 },
    charge: 0,
    color: '#f1f5f9',
    radius: 15,
    kind: 'salt'
  }
};

export const AVOGADRO_CONSTANT = 6.02e23;
export const DEFAULT_TOKEN_SCALE_MOL = 0.1; // 1 Visual Particle Token = 0.1 mol
