import type { Lender, LoanApplication, MatchResult } from './types';

const lenders: Lender[] = [
  {
    id: 'stearns-bank',
    name: 'Stearns Bank',
    logoId: 'stearns-bank-logo',
    focus: 'Equipment Finance',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 25000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 500000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 2 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 680 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 700 },
      ],
      restrictions: [
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ['Cannabis', 'Firearms'] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ['NV', 'AK'] },
      ],
    },
  },
  {
    id: 'apex-commercial-capital',
    name: 'Apex Commercial Capital',
    logoId: 'apex-capital-logo',
    focus: 'Broker Guidelines',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 10000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 250000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 0.5 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 640 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 650 },
      ],
      restrictions: [
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ['Adult Entertainment'] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: [] },
      ],
    },
  },
  {
    id: 'advantage-plus-financing',
    name: 'Advantage+ Financing',
    logoId: 'advantage-plus-logo',
    focus: 'Broker ICP ($75K non-trucking)',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 15000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 75000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 3 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 720 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 750 },
      ],
      restrictions: [
        { key: 'restrictedEquipment', name: 'Restricted Equipment', type: 'notIn', value: ['Trucks'] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ['LA'] },
      ],
    },
  },
  {
    id: 'citizens-bank',
    name: 'Citizens Bank',
    logoId: 'citizens-bank-logo',
    focus: '2025 Equipment Finance Program',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 50000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 1000000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 5 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 700 },
        { key: 'hasBankruptcy', name: 'No Bankruptcy', type: 'equals', value: false },
      ],
      restrictions: [
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ['Gaming', 'Speculative Real Estate'] },
      ],
    },
  },
  {
    id: 'falcon-equipment-finance',
    name: 'Falcon Equipment Finance',
    logoId: 'falcon-finance-logo',
    focus: 'Rates & Programs',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 5000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 150000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 1 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 660 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: ['Construction', 'Manufacturing', 'Transportation'] },
      ],
    },
  },
];


const applications: LoanApplication[] = [
  {
    id: 'app-001',
    borrower: { name: 'Innovate Construction', industry: 'Construction', state: 'CA', yearsInBusiness: 5, revenue: 2000000 },
    guarantor: { fico: 750, hasBankruptcy: false, hasJudgements: false },
    businessCredit: { payNetScore: 760 },
    loan: { amount: 120000, term: 48, equipmentType: 'Excavator', equipmentValue: 150000 },
    status: 'Matched',
    date: '2024-05-10',
    matchResults: [
      {
        lenderId: 'stearns-bank',
        isEligible: true,
        fitScore: 92,
        program: 'Prime Equipment',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 680', isMet: true, required: '680+', actual: '750' },
          { criterion: 'Time in Business', description: 'Minimum 2 years in business', isMet: true, required: '2+ years', actual: '5 years' },
          { criterion: 'Loan Amount', description: 'Between $25k and $500k', isMet: true, required: '$25k - $500k', actual: '$120k' },
        ],
      },
      {
        lenderId: 'citizens-bank',
        isEligible: true,
        fitScore: 85,
        program: 'Established Business Tier',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 700', isMet: true, required: '700+', actual: '750' },
          { criterion: 'Time in Business', description: 'Minimum 5 years in business', isMet: true, required: '5+ years', actual: '5 years' },
        ],
      },
      {
        lenderId: 'advantage-plus-financing',
        isEligible: false,
        fitScore: 30,
        program: 'N/A',
        reasons: [
          { criterion: 'Loan Amount', description: 'Maximum loan of $75k', isMet: false, required: '< $75,000', actual: '$120,000' },
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 720', isMet: true, required: '720+', actual: '750' },
        ],
      },
    ],
  },
  {
    id: 'app-002',
    borrower: { name: 'Speedy Logistics LLC', industry: 'Transportation', state: 'TX', yearsInBusiness: 1, revenue: 500000 },
    guarantor: { fico: 670, hasBankruptcy: false, hasJudgements: false },
    businessCredit: { payNetScore: 680 },
    loan: { amount: 60000, term: 36, equipmentType: 'Truck', equipmentValue: 80000 },
    status: 'Matched',
    date: '2024-05-12',
    matchResults: [
      {
        lenderId: 'apex-commercial-capital',
        isEligible: true,
        fitScore: 88,
        program: 'Startup Fleet',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 640', isMet: true, required: '640+', actual: '670' },
          { criterion: 'Time in Business', description: 'Minimum 0.5 years in business', isMet: true, required: '0.5+ years', actual: '1 year' },
        ],
      },
      {
        lenderId: 'falcon-equipment-finance',
        isEligible: true,
        fitScore: 75,
        program: 'Standard Program',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 660', isMet: true, required: '660+', actual: '670' },
          { criterion: 'Equipment Type', description: 'Transportation is an allowed equipment type', isMet: true, required: 'Allowed', actual: 'Allowed' },
        ],
      },
      {
        lenderId: 'stearns-bank',
        isEligible: false,
        fitScore: 40,
        program: 'N/A',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 680', isMet: false, required: '680+', actual: '670' },
          { criterion: 'Time in Business', description: 'Minimum 2 years in business', isMet: false, required: '2+ years', actual: '1 year' },
        ],
      },
    ],
  },
  {
    id: 'app-003',
    borrower: { name: 'The Green Leaf Co.', industry: 'Cannabis', state: 'CO', yearsInBusiness: 4, revenue: 3000000 },
    guarantor: { fico: 780, hasBankruptcy: false, hasJudgements: false },
    businessCredit: { payNetScore: 790 },
    loan: { amount: 200000, term: 60, equipmentType: 'Farming Equipment', equipmentValue: 250000 },
    status: 'Rejected',
    date: '2024-05-15',
    matchResults: [
      {
        lenderId: 'stearns-bank',
        isEligible: false,
        fitScore: 10,
        program: 'N/A',
        reasons: [
          { criterion: 'Industry', description: 'Cannabis is a restricted industry', isMet: false, required: 'Not Cannabis', actual: 'Cannabis' },
        ],
      },
      {
        lenderId: 'citizens-bank',
        isEligible: true,
        fitScore: 70,
        program: 'Specialty Program',
        reasons: [
          { criterion: 'FICO Score', description: 'Minimum FICO Score of 700', isMet: true, required: '700+', actual: '780' },
          { criterion: 'Time in Business', description: 'Minimum 5 years in business', isMet: false, required: '5+ years', actual: '4 years' },
        ],
      },
    ],
  },
];

export function getApplications(): LoanApplication[] {
  return applications;
}

export function getApplicationById(id: string): LoanApplication | undefined {
  return applications.find((app) => app.id === id);
}

export function getLenders(): Lender[] {
  return lenders;
}

export function getLenderById(id: string): Lender | undefined {
  return lenders.find((lender) => lender.id === id);
}
