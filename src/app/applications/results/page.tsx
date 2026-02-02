'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Building,
  Calendar,
  DollarSign,
  Sparkles,
  User,
} from 'lucide-react';
import type { LoanApplication } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { LenderResultCard } from '@/components/lender-result-card';
import { AiRecommendationLoader } from './ai-recommendation-loader';


function ResultsDisplay() {
    const searchParams = useSearchParams();
    const data = searchParams.get('data');

    const application: LoanApplication | null = useMemo(() => {
        if (!data) return null;
        try {
            const json = Buffer.from(data, 'base64').toString('utf-8');
            return JSON.parse(json);
        } catch (e) {
            console.error("Failed to parse application data", e);
            return null;
        }
    }, [data]);

    if (!application) {
        return (
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
                 <Card className="text-center py-12">
                    <CardHeader>
                        <CardTitle>Error</CardTitle>
                        <CardDescription>Could not load application results. Please try again.</CardDescription>
                    </CardHeader>
                </Card>
            </main>
        );
    }
  
    const matchedLenders = application.matchResults.filter(r => r.isEligible).sort((a,b) => b.fitScore - a.fitScore);
    const unmatchedLenders = application.matchResults.filter(r => !r.isEligible);

    return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="flex items-center">
            <h1 className="font-semibold text-lg md:text-2xl">
            Application Results: {application.borrower.name}
            </h1>
            <Badge 
            variant={application.status === 'Matched' ? 'default' : application.status === 'Pending' ? 'secondary' : 'destructive'}
            className={`ml-4 ${application.status === 'Matched' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : ''}`}
            >
            {application.status}
            </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Cards with application summary */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Loan Amount</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${application.loan.amount.toLocaleString()}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Business</CardTitle>
                    <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{application.borrower.name}</div>
                    <p className="text-xs text-muted-foreground">{application.borrower.industry}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Guarantor FICO</CardTitle>
                    <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{application.guarantor.fico}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Application Date</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{application.date}</div>
                </CardContent>
            </Card>
        </div>

        <Suspense fallback={
             <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="flex flex-row items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-full">
                        <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-primary">Streamlined Recommendations</CardTitle>
                        <Skeleton className="h-4 w-full max-w-lg mt-2" />
                    </div>
                </CardHeader>
            </Card>
        }>
            <AiRecommendationLoader application={application} />
        </Suspense>
        
        <Tabs defaultValue="matched" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="matched">Matched Lenders ({matchedLenders.length})</TabsTrigger>
            <TabsTrigger value="unmatched">Unmatched Lenders ({unmatchedLenders.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="matched">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {matchedLenders.map(result => (
                        <LenderResultCard key={result.lenderId} result={result} />
                    ))}
                </div>
                {matchedLenders.length === 0 && (
                    <Card className="text-center py-12">
                        <CardHeader>
                            <CardTitle>No Matched Lenders</CardTitle>
                            <CardDescription>No lenders were found to be eligible based on the current application data.</CardDescription>
                        </CardHeader>
                    </Card>
                )}
            </TabsContent>
            <TabsContent value="unmatched">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {unmatchedLenders.map(result => (
                        <LenderResultCard key={result.lenderId} result={result} />
                    ))}
                </div>
                {unmatchedLenders.length === 0 && (
                    <Card className="text-center py-12">
                        <CardHeader>
                            <CardTitle>No Unmatched Lenders</CardTitle>
                            <CardDescription>All lenders were found to be a potential match.</CardDescription>
                        </CardHeader>
                    </Card>
                )}
            </TabsContent>
        </Tabs>
        </main>
    );
}

export default function ApplicationResultsPage() {
    return (
        <Suspense fallback={
            <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
                <Skeleton className="h-8 w-1/2" />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Skeleton className="h-24" />
                    <Skeleton className="h-24" />
                    <Skeleton className="h-24" />
                    <Skeleton className="h-24" />
                </div>
                <Skeleton className="h-32" />
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Skeleton className="h-64" />
                    <Skeleton className="h-64" />
                    <Skeleton className="h-64" />
                </div>
            </div>
        }>
            <ResultsDisplay />
        </Suspense>
    )
}
