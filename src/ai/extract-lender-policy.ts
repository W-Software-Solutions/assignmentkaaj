'use server';
/**
 * @fileOverview An AI flow to extract lender policy data from a PDF document.
 *
 * - extractLenderPolicy - A function that takes a PDF and returns structured policy data.
 * - LenderPolicyExtractionInput - The input type for the extractLenderPolicy function.
 * - LenderPolicyExtractionOutput - The return type for the extractLenderPolicy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PolicyCriterionSchema = z.object({
    key: z.string().describe("The programmatic key for the criterion (e.g., 'minFico', 'restrictedIndustries')."),
    name: z.string().describe("The human-readable name of the criterion (e.g., 'Minimum FICO Score')."),
    type: z.enum(['min', 'max', 'equals', 'in', 'notIn']).describe("The type of comparison to perform."),
    value: z.any().describe("The value to compare against. Can be a number, boolean, or array of strings."),
});

const LenderPolicySchema = z.object({
    general: z.array(PolicyCriterionSchema).describe("General loan and business requirements."),
    credit: z.array(PolicyCriterionSchema).describe("Credit score and history requirements."),
    restrictions: z.array(PolicyCriterionSchema).describe("Restricted states, industries, or equipment types."),
});

const LenderPolicyExtractionInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF file of a lender's guidelines, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:application/pdf;base64,<encoded_data>'."
    ),
});
export type LenderPolicyExtractionInput = z.infer<typeof LenderPolicyExtractionInputSchema>;

const LenderPolicyExtractionOutputSchema = z.object({
    id: z.string().describe("A unique identifier for the lender, derived from the lender's name (e.g., 'new-bank-inc')."),
    name: z.string().describe("The full name of the lender."),
    logoId: z.string().describe("A unique ID for the lender's logo, derived from the name (e.g., 'new-bank-inc-logo')."),
    focus: z.string().describe("The lender's primary focus or program name (e.g., 'Equipment Finance')."),
    policy: LenderPolicySchema.describe("The structured credit policy extracted from the document."),
});
export type LenderPolicyExtractionOutput = z.infer<typeof LenderPolicyExtractionOutputSchema>;


export async function extractLenderPolicy(
  input: LenderPolicyExtractionInput
): Promise<LenderPolicyExtractionOutput> {
  return extractLenderPolicyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractLenderPolicyPrompt',
  input: {schema: LenderPolicyExtractionInputSchema},
  output: {schema: LenderPolicyExtractionOutputSchema},
  prompt: `You are an expert financial analyst specializing in parsing lender credit policy documents.
Your task is to analyze the provided PDF document and extract the key policy criteria into a structured JSON format.

Analyze the document provided via the media reference below.
Document: {{media url=pdfDataUri}}

Extract the following information:
1.  **Lender Name**: The full name of the lending institution.
2.  **Lender ID**: Create a URL-friendly slug from the name (e.g., "Stearns Bank" becomes "stearns-bank").
3.  **Logo ID**: Create a logo ID by appending "-logo" to the Lender ID.
4.  **Focus**: Identify the main program name or area of focus (e.g., "Equipment Finance Credit Box", "Broker Guidelines").
5.  **Policy Criteria**: Extract all specific rules and structure them into 'general', 'credit', and 'restrictions' categories.
    - For each criterion, determine the correct programmatic 'key' (e.g., 'minFico', 'maxLoanAmount', 'restrictedStates').
    - Determine the 'type' of rule: 'min', 'max', 'equals' (for booleans), 'in' (for allowed lists), or 'notIn' (for restricted lists).
    - Extract the 'value'. This will be a number, a boolean, or an array of strings. For example, for "Minimum FICO Score: 680", the key is 'minFico', type is 'min', and value is 600. For "Restricted Industries: Cannabis", the key is 'restrictedIndustries', type is 'notIn', and value is ['Cannabis']. For "No prior bankruptcies", the key is 'hasBankruptcy', type is 'equals', and value is false.

Pay close attention to details like minimum FICO scores, minimum time in business, min/max loan amounts, and any restricted or allowed states, industries, or equipment types.
  `,
});

const extractLenderPolicyFlow = ai.defineFlow(
  {
    name: 'extractLenderPolicyFlow',
    inputSchema: LenderPolicyExtractionInputSchema,
    outputSchema: LenderPolicyExtractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
