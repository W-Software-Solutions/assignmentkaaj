'use server';

import { z } from 'zod';
import { runMatchingEngine } from '@/lib/matching-engine';
import type { LoanApplication } from '@/lib/types';

const formSchema = z.object({
  businessName: z.string().min(2, "Business name is required."),
  industry: z.string().min(2, "Industry is required."),
  state: z.string().length(2, "Use 2-letter state code."),
  yearsInBusiness: z.coerce.number().min(0, "Years in business must be positive."),
  revenue: z.coerce.number().min(0, "Revenue must be positive."),
  fico: z.coerce.number().min(300).max(850, "Invalid FICO score."),
  hasBankruptcy: z.string().transform(v => v === 'true'),
  hasJudgements: z.string().transform(v => v === 'true'),
  payNetScore: z.coerce.number().min(400, "Invalid PayNet score."),
  amount: z.coerce.number().min(1000, "Loan amount must be at least $1,000."),
  term: z.coerce.number().min(12, "Term must be at least 12 months."),
  equipmentType: z.string().min(2, "Equipment type is required."),
  equipmentValue: z.coerce.number().min(1000, "Equipment value is required."),
});

export async function processApplicationAndEncode(formData: FormData): Promise<{data?: string; error?: string}> {
    const validatedFields = formSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        console.error(validatedFields.error.flatten().fieldErrors);
        return { error: 'Invalid form data. Check console for details.' };
    }
    const data = validatedFields.data;
    const appData = {
        borrower: {
            name: data.businessName,
            industry: data.industry,
            state: data.state,
            yearsInBusiness: data.yearsInBusiness,
            revenue: data.revenue,
        },
        guarantor: {
            fico: data.fico,
            hasBankruptcy: data.hasBankruptcy,
            hasJudgements: data.hasJudgements,
        },
        businessCredit: {
            payNetScore: data.payNetScore,
        },
        loan: {
            amount: data.amount,
            term: data.term,
            equipmentType: data.equipmentType,
            equipmentValue: data.equipmentValue,
        },
    };

    const matchResults = runMatchingEngine(appData);

    const newApplication: LoanApplication = {
        id: `new-${Date.now()}`,
        ...appData,
        matchResults,
        status: matchResults.some(m => m.isEligible) ? 'Matched' : 'Rejected',
        date: new Date().toISOString().split('T')[0],
    };

    const json = JSON.stringify(newApplication);
    const encoded = Buffer.from(json).toString('base64');
    
    return { data: encoded };
}
