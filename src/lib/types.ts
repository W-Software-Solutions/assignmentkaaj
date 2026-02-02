export type Borrower = {
  name: string;
  industry: string;
  state: string;
  yearsInBusiness: number;
  revenue: number;
};

export type Guarantor = {
  fico: number;
  hasBankruptcy: boolean;
  hasJudgements: boolean;
};

export type BusinessCredit = {
  payNetScore: number;
};

export type Loan = {
  amount: number;
  term: number; // in months
  equipmentType: string;
  equipmentValue: number;
};

export type PolicyCriterion = {
  key: string;
  name: string;
  type: 'min' | 'max' | 'equals' | 'in' | 'notIn';
  value: any;
};

export type CriterionResult = {
  criterion: string;
  description: string;
  isMet: boolean;
  required: string;
  actual: string;
  type: PolicyCriterion['type'];
};

export type MatchResult = {
  lenderId: string;
  isEligible: boolean;
  fitScore: number;
  program: string;
  reasons: CriterionResult[];
};

export type LoanApplication = {
  id: string;
  borrower: Borrower;
  guarantor: Guarantor;
  businessCredit: BusinessCredit;
  loan: Loan;
  status: 'Matched' | 'Pending' | 'Rejected';
  date: string;
  matchResults: MatchResult[];
};

export type Lender = {
  id: string;
  name: string;
  logoId: string;
  focus: string;
  policy: {
    general: PolicyCriterion[];
    credit: PolicyCriterion[];
    restrictions: PolicyCriterion[];
  };
};
