import type { Lender, LoanApplication, MatchResult, PolicyCriterion } from './types';
import { getLenders } from './data';

type ApplicationData = Omit<LoanApplication, 'id' | 'status' | 'date' | 'matchResults'>;

function checkCriterion(appData: ApplicationData, criterion: PolicyCriterion): { isMet: boolean; actual: string; required: string } {
    const { key, type, value } = criterion;

    let appValue: any;
    let required = '';
    
    // Map application data to policy keys
    switch (key) {
        case 'minLoanAmount':
        case 'maxLoanAmount':
            appValue = appData.loan.amount;
            break;
        case 'minTimeInBusiness':
            appValue = appData.borrower.yearsInBusiness;
            break;
        case 'minFico':
            appValue = appData.guarantor.fico;
            break;
        case 'minPayNet':
            appValue = appData.businessCredit.payNetScore;
            break;
        case 'hasBankruptcy':
            appValue = appData.guarantor.hasBankruptcy;
            break;
        case 'restrictedIndustries':
            appValue = appData.borrower.industry;
            break;
        case 'restrictedStates':
            appValue = appData.borrower.state;
            break;
        case 'restrictedEquipment':
        case 'allowedEquipment':
            appValue = appData.loan.equipmentType;
            break;
        default:
            return { isMet: true, actual: 'N/A', required: 'N/A' }; // Unknown criteria are ignored
    }
    
    let isMet = false;

    switch (type) {
        case 'min':
            isMet = appValue >= value;
            required = `${value}+`;
            break;
        case 'max':
            isMet = appValue <= value;
            required = `< ${value}`;
            break;
        case 'equals':
            isMet = appValue === value;
            required = `${value}`;
            break;
        case 'in':
            // Case-insensitive check
            isMet = Array.isArray(value) && value.some((v: string) => v.toLowerCase().includes(appValue.toLowerCase()));
            required = `In [${value.join(', ')}]`;
            break;
        case 'notIn':
             // Case-insensitive check
            isMet = !Array.isArray(value) || !value.some((v: string) => v.toLowerCase() === appValue.toLowerCase());
            required = `Not in [${value.join(', ')}]`;
            break;
    }

    const actual = typeof appValue === 'boolean' ? (appValue ? 'Yes' : 'No') : `${appValue}`;
    if (typeof value === 'boolean' && type === 'equals') {
        required = value ? 'Yes' : 'No';
    }


    return { isMet, actual: `${actual}`, required };
}


export function runMatchingEngine(appData: ApplicationData): MatchResult[] {
    const lenders = getLenders();
    const results: MatchResult[] = [];

    lenders.forEach(lender => {
        const allCriteria = [...lender.policy.general, ...lender.policy.credit, ...lender.policy.restrictions].filter(c => c.key);
        
        let metCriteriaCount = 0;
        let isEligible = true;

        const reasons = allCriteria.map(criterion => {
            // Handle null/undefined values for criteria which means they are not applicable
            if (criterion.value === null || criterion.value === undefined) {
                metCriteriaCount++; // Assume a null criterion is a met criterion
                return {
                    criterion: criterion.name,
                    description: '',
                    isMet: true,
                    required: 'N/A',
                    actual: 'N/A',
                    type: criterion.type,
                };
            }

            const result = checkCriterion(appData, criterion);
            if (result.isMet) {
                metCriteriaCount++;
            } else {
                isEligible = false;
            }
            return {
                criterion: criterion.name,
                description: '', // Can be populated if needed
                isMet: result.isMet,
                required: result.required,
                actual: result.actual,
                type: criterion.type,
            };
        });

        // The fit score is the percentage of criteria met.
        const fitScore = Math.round((metCriteriaCount / allCriteria.length) * 100);
        
        results.push({
            lenderId: lender.id,
            isEligible,
            fitScore,
            program: isEligible ? 'Matched Program' : 'N/A', // Program logic can be more complex
            reasons,
        });
    });

    return results;
}
