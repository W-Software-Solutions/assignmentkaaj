import { aiLenderRecommendation } from '@/ai/ai-lender-recommendation';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { LoanApplication } from '@/lib/types';
import { Sparkles } from 'lucide-react';

export async function AiRecommendationLoader({ application }: { application: LoanApplication }) {
  const recommendation = await aiLenderRecommendation({
    loanAmount: application.loan.amount,
    ficoScore: application.guarantor.fico,
    yearsInBusiness: application.borrower.yearsInBusiness,
    industry: application.borrower.industry,
    state: application.borrower.state,
    revenue: application.borrower.revenue,
    paynetScore: application.businessCredit.payNetScore,
    equipmentType: application.loan.equipmentType,
  });

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="p-2 bg-primary/10 rounded-full">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <div>
          <CardTitle className="text-primary">Streamlined Recommendations</CardTitle>
          <CardDescription className="text-foreground/80">
            {recommendation.recommendation}
          </CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}
