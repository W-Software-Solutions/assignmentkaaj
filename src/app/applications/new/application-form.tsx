"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { processApplicationAndEncode } from "@/app/actions";

const formSchema = z.object({
  // Borrower
  businessName: z.string().min(2, "Business name is required."),
  industry: z.string().min(2, "Industry is required."),
  state: z.string().length(2, "Use 2-letter state code."),
  yearsInBusiness: z.coerce.number().min(0, "Years in business must be positive."),
  revenue: z.coerce.number().min(0, "Revenue must be positive."),

  // Guarantor
  fico: z.coerce.number().min(300).max(850, "Invalid FICO score."),
  hasBankruptcy: z.boolean().default(false),
  hasJudgements: z.boolean().default(false),

  // Business Credit
  payNetScore: z.coerce.number().min(400, "Invalid PayNet score."),

  // Loan
  amount: z.coerce.number().min(1000, "Loan amount must be at least $1,000."),
  term: z.coerce.number().min(12, "Term must be at least 12 months."),
  equipmentType: z.string().min(2, "Equipment type is required."),
  equipmentValue: z.coerce.number().min(1000, "Equipment value is required."),
});

export function ApplicationForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessName: "Innovate Construction",
      industry: "Construction",
      state: "CA",
      yearsInBusiness: 5,
      revenue: 2000000,
      fico: 750,
      hasBankruptcy: false,
      hasJudgements: false,
      payNetScore: 760,
      amount: 120000,
      term: 48,
      equipmentType: "Excavator",
      equipmentValue: 150000,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    toast({
      title: "Processing Application...",
      description: "Running matching engine. This may take a moment.",
    });

    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const result = await processApplicationAndEncode(formData);

    setIsSubmitting(false);

    if (result.data) {
        router.push(`/applications/results?data=${result.data}`);
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error || "An unknown error occurred.",
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Tabs defaultValue="business" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="business">Business Info</TabsTrigger>
            <TabsTrigger value="guarantor">Guarantor</TabsTrigger>
            <TabsTrigger value="loan">Loan Details</TabsTrigger>
          </TabsList>

          <TabsContent value="business">
            <Card>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Tell us about the business seeking the loan.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField control={form.control} name="businessName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="industry" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Industry</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="state" render={({ field }) => (
                      <FormItem>
                        <FormLabel>State</FormLabel>
                        <FormControl><Input {...field} placeholder="e.g., CA" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="yearsInBusiness" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years in Business</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="revenue" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Annual Revenue</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guarantor">
            <Card>
              <CardHeader>
                <CardTitle>Personal Guarantor</CardTitle>
                <CardDescription>Details about the primary individual guaranteeing the loan.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="fico" render={({ field }) => (
                        <FormItem>
                            <FormLabel>FICO Score</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField control={form.control} name="payNetScore" render={({ field }) => (
                        <FormItem>
                            <FormLabel>PayNet Score</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                             <FormDescription>Business credit score.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                <FormField control={form.control} name="hasBankruptcy" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <FormLabel>Prior Bankruptcy?</FormLabel>
                            <FormDescription>Any bankruptcies in the last 7 years?</FormDescription>
                        </div>
                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    </FormItem>
                    )}
                />
                 <FormField control={form.control} name="hasJudgements" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            <FormLabel>Outstanding Judgements?</FormLabel>
                            <FormDescription>Any active judgements or liens?</FormDescription>
                        </div>
                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    </FormItem>
                    )}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="loan">
            <Card>
              <CardHeader>
                <CardTitle>Loan & Equipment Details</CardTitle>
                <CardDescription>Specify the loan amount and the equipment being financed.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="amount" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Loan Amount</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="term" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Loan Term (months)</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="equipmentType" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Equipment Type</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField control={form.control} name="equipmentValue" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Equipment Value</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
              </CardContent>
              <CardFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Find Lenders
                  </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </form>
    </Form>
  );
}
