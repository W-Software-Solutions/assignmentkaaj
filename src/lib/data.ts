import type { Lender, LoanApplication, MatchResult } from './types';

const lenders: Lender[] = [
  {
    id: 'citizens-bank-tier-1',
    name: 'Citizens Bank',
    logoId: 'citizens-bank-logo',
    focus: 'Tier 1: General Program',
    policy: {
      general: [
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 75000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 2 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 700 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: [
            "Class 8 Trucks", "Class 8 Trailers", "Dump Trucks", "Medium Duty Trucks", "Light Duty Trucks",
            "Construction Equipment", "Automotive Repair Equipment", "Copy Machines", "Office Equipment",
            "Restaurant Equipment", "Commercial Lawn/Turf Equipment", "Farm Equipment",
            "Audio/Visual Equipment", "Medical Equipment", "Janitorial Equipment",
            "Machine Tools", "Material Handling Equipment"
        ]},
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ['CA'] },
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ['Cannabis', 'Straw purchase/investor deals'] },
      ],
    },
  },
  {
    id: 'citizens-bank-tier-2',
    name: 'Citizens Bank',
    logoId: 'citizens-bank-logo',
    focus: 'Tier 2: Start up Program',
    policy: {
      general: [
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 50000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 0 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 700 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: ["Trucking", "General Equipment"] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ['CA'] },
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ['Cannabis'] },
      ],
    },
  },
  {
    id: 'falcon-equipment-finance-standard',
    name: 'Falcon Equipment Finance',
    logoId: 'falcon-finance-logo',
    focus: 'Standard Rates & Programs',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 15000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 350000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 3 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 680 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 660 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: [ "Trucking", "Logging", "Commercial Transactions", "Manufacturing", "Machine Tools", "Woodworking", "Class 8 trucks and trailers", "Reefer trailers" ] },
      ],
    },
  },
    {
    id: 'advantage-plus-financing-non-trucking',
    name: 'Advantage+ Financing',
    logoId: 'advantage-plus-logo',
    focus: 'Broker Ideal Customer Profile (Non-Trucking)',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 10000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 75000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 3 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 680 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: ["General Business Equipment"] },
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: ["Trucking"] },
      ],
    },
  },
  {
    id: 'apex-commercial-capital-a-rates',
    name: 'Apex Commercial Capital',
    logoId: 'apex-capital-logo',
    focus: 'Standard Pricing (A Rates)',
    policy: {
      general: [
        { key: 'minLoanAmount', name: 'Minimum Loan Amount', type: 'min', value: 10000 },
        { key: 'maxLoanAmount', name: 'Maximum Loan Amount', type: 'max', value: 500000 },
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 5 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 700 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 660 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: [ "Arbor/Landscaping", "Industrial Machinery", "Automotive Repair", "Machine Tools", "Construction/Trade Contractors", "Medical/Dental/Veterinarian", "Commercial/Industrial Cleaning", "Vocational Trucks", "Forklifts", "Waste Management" ] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ["CA", "NV", "ND", "VT"] },
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: [ "Trucking (Local & Long Haul)", "Aircrafts/Boats", "ATMS", "Audio/Visual", "Cannabis", "Casino/Gambling", "Churches/Non-profits", "Copiers", "Electric Vehicles", "Fad Medical", "Furniture", "Kiosks", "Leasehold Improvements", "Logging Equipment", "Nail Salons", "Petroleum Industry (Oil/Gas)", "Tanning Beds" ] },
      ],
    },
  },
  {
    id: 'stearns-bank-tier-1',
    name: 'Stearns Bank',
    logoId: 'stearns-bank-logo',
    focus: 'Equipment Finance Tier 1',
    policy: {
      general: [
        { key: 'minTimeInBusiness', name: 'Minimum Time in Business (Years)', type: 'min', value: 3 },
      ],
      credit: [
        { key: 'minFico', name: 'Minimum FICO Score', type: 'min', value: 725 },
        { key: 'minPayNet', name: 'Minimum PayNet Score', type: 'min', value: 685 },
      ],
      restrictions: [
        { key: 'allowedEquipment', name: 'Allowed Equipment', type: 'in', value: ["Essential Use Equipment"] },
        { key: 'restrictedStates', name: 'Restricted States', type: 'notIn', value: ["Foreign Country"] },
        { key: 'restrictedIndustries', name: 'Restricted Industries', type: 'notIn', value: [ "Gaming/Gambling", "Hazmat", "Oil & Gas", "MSBS", "Adult Entertainment", "Non-Essential Use", "Weapons/Firearms", "Beauty/Tanning Salons", "Tattoo/Piercing", "Aesthetic", "Real Estate", "OTR", "Restaurants", "Car Wash" ] },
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
    status: 'Pending',
    date: '2024-05-10',
    matchResults: [],
  },
  {
    id: 'app-002',
    borrower: { name: 'Speedy Logistics LLC', industry: 'Transportation', state: 'TX', yearsInBusiness: 1, revenue: 500000 },
    guarantor: { fico: 670, hasBankruptcy: false, hasJudgements: false },
    businessCredit: { payNetScore: 680 },
    loan: { amount: 60000, term: 36, equipmentType: 'Truck', equipmentValue: 80000 },
    status: 'Pending',
    date: '2024-05-12',
    matchResults: [],
  },
  {
    id: 'app-003',
    borrower: { name: 'The Green Leaf Co.', industry: 'Cannabis', state: 'CO', yearsInBusiness: 4, revenue: 3000000 },
    guarantor: { fico: 780, hasBankruptcy: false, hasJudgements: false },
    businessCredit: { payNetScore: 790 },
    loan: { amount: 200000, term: 60, equipmentType: 'Farming Equipment', equipmentValue: 250000 },
    status: 'Pending',
    date: '2024-05-15',
    matchResults: [],
  },
];

export function getApplications(): LoanApplication[] {
  return applications;
}

export function getApplicationById(id: string): LoanApplication | undefined {
  // For existing applications, we need to run the matching engine on the fly
  // as the match results are not persisted.
  const app = applications.find((app) => app.id === id);
  if (app && app.matchResults.length === 0) {
    const { runMatchingEngine } = require('./matching-engine');
    const appData = {
        borrower: app.borrower,
        guarantor: app.guarantor,
        businessCredit: app.businessCredit,
        loan: app.loan,
    };
    app.matchResults = runMatchingEngine(appData);
    app.status = app.matchResults.some(m => m.isEligible) ? 'Matched' : 'Rejected';
  }
  return app;
}

export function getLenders(): Lender[] {
  return lenders;
}

export function getLenderById(id: string): Lender | undefined {
  return lenders.find((lender) => lender.id === id);
}
