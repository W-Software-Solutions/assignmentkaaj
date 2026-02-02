import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getLenderById } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { MatchResult, CriterionResult } from '@/lib/types';
import { cn } from '@/lib/utils';

function getRejectionReason(reason: CriterionResult): string {
    const actual = reason.actual;
    const required = reason.required;

    switch (reason.type) {
        case 'min':
            return `Value of ${actual} is below the required minimum of ${required}.`;
        case 'max':
             return `Value of ${actual} exceeds the required maximum of ${required}.`;
        case 'notIn':
            return `'${actual}' is a restricted value.`;
        case 'equals':
             return `Required value is ${required}, but applicant has ${actual}.`;
        case 'in':
             return `'${actual}' is not in the list of allowed values.`;
        default:
            return `The value '${actual}' did not meet the requirement of '${required}'.`;
    }
}


export function LenderResultCard({ result }: { result: MatchResult }) {
  const lender = getLenderById(result.lenderId);
  if (!lender) return null;

  const logo = PlaceHolderImages.find((img) => img.id === lender.logoId);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            {logo ? (
              <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={120}
                height={24}
                className="object-contain h-6 mb-2"
                data-ai-hint={logo.imageHint}
              />
            ) : (
              <CardTitle>{lender.name}</CardTitle>
            )}
            <CardDescription>{result.program}</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-muted-foreground">Fit Score</p>
            <p className="text-2xl font-bold">{result.fitScore}%</p>
          </div>
        </div>
        <Progress value={result.fitScore} className="w-full h-2 mt-2" />
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Criteria Breakdown</AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-3 text-sm">
                {result.reasons.map((reason, index) => (
                  <li key={`${reason.criterion}-${index}`} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2 font-medium">
                        {reason.isMet ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                            <XCircle className="h-4 w-4 text-destructive" />
                        )}
                        <span>{reason.criterion}</span>
                        </div>
                        <div className={cn("text-right text-muted-foreground", reason.isMet ? 'text-green-600' : 'text-destructive')}>
                            <span>{reason.actual}</span>
                            <span className="text-xs"> (Req: {reason.required})</span>
                        </div>
                    </div>
                    {!reason.isMet && (
                        <p className="pl-6 text-xs text-destructive/80">
                            {getRejectionReason(reason)}
                        </p>
                    )}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
