'use server';

import { extractLenderPolicy } from '@/ai/extract-lender-policy';

export async function extractLenderPolicyFromPdf(pdfDataUri: string): Promise<{ data?: string, error?: string }> {
    if (!pdfDataUri) {
        return { error: "No PDF data provided." };
    }

    try {
        const result = await extractLenderPolicy({ pdfDataUri });
        const jsonResult = JSON.stringify(result, null, 2);
        return { data: jsonResult };
    } catch (e: any) {
        console.error("Error extracting policy:", e);
        return { error: `An error occurred during extraction: ${e.message || 'Unknown error'}` };
    }
}
