"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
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

const steps = [
  {
    id: 'Business Info',
    fields: ['businessName', 'industry', 'state', 'yearsInBusiness', 'revenue'],
  },
  {
    id: 'Guarantor & Credit',
    fields: ['fico', 'payNetScore', 'hasBankruptcy', 'hasJudgements'],
  },
  {
    id: 'Loan & Equipment',
    fields: ['amount', 'term', 'equipmentType', 'equipmentValue'],
  },
];


export function ApplicationForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessName: "Precision Manufacturing",
      industry: "Manufacturing",
      state: "TX",
      yearsInBusiness: 4,
      revenue: 1500000,
      fico: 720,
      hasBankruptcy: false,
      hasJudgements: false,
      payNetScore: 680,
      amount: 75000,
      term: 48,
      equipmentType: "Machine Tools",
      equipmentValue: 90000,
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

  type FieldName = keyof z.infer<typeof formSchema>;

  const nextStep = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const fields = steps[currentStep].fields as FieldName[];
    const output = await form.trigger(fields, { shouldFocus: true });
  
    if (!output) return;
  
    if (currentStep < steps.length - 1) {
      setCurrentStep(step => step + 1);
    }
  };
  
  const prevStep = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (currentStep > 0) {
      setCurrentStep(step => step - 1);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        <div className="flex items-start">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center text-center px-4">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all",
                    currentStep === index && "border-primary text-primary",
                    currentStep > index && "bg-primary border-primary text-primary-foreground",
                    currentStep < index && "border-border text-muted-foreground",
                  )}
                >
                  {currentStep > index ? <Check className="h-6 w-6" /> : <span>{index + 1}</span>}
                </div>
                <p className={cn(
                  "mt-2 text-sm font-medium transition-colors",
                  currentStep >= index ? "text-primary" : "text-muted-foreground"
                )}>{step.id}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={cn("flex-auto border-t-2 mt-5 transition-colors", currentStep > index ? "border-primary" : "border-border")} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className={currentStep === 0 ? "block" : "hidden"}>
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
        </div>

        <div className={currentStep === 1 ? "block" : "hidden"}>
          <Card>
            <CardHeader>
              <CardTitle>Guarantor & Credit</CardTitle>
              <CardDescription>Details about the personal guarantor and business credit.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="fico" render={({ field }) => (
                      <FormItem>
                          <FormLabel>Personal FICO Score</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormMessage />
                      </FormItem>
                      )}
                  />
                  <FormField control={form.control} name="payNetScore" render={({ field }) => (
                      <FormItem>
                          <FormLabel>Business PayNet Score</FormLabel>
                          <FormControl><Input type="number" {...field} /></FormControl>
                          <FormMessage />
                      </FormItem>
                      )}
                  />
              </div>
              <FormField control={form.control} name="hasBankruptcy" render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                      <div className="space-y-0.5">
                          <FormLabel>Prior Bankruptcy?</FormLabel>
                          <FormDescription>Have they had any bankruptcies in the last 7 years?</FormDescription>
                      </div>
                      <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  </FormItem>
                  )}
              />
               <FormField control={form.control} name="hasJudgements" render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                      <div className="space-y-0.5">
                          <FormLabel>Outstanding Judgements?</FormLabel>
                          <FormDescription>Are there any active judgements or liens?</FormDescription>
                      </div>
                      <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  </FormItem>
                  )}
              />
            </CardContent>
          </Card>
        </div>
        
        <div className={currentStep === 2 ? "block" : "hidden"}>
          <Card>
            <CardHeader>
              <CardTitle>Loan & Equipment</CardTitle>
              <CardDescription>Specify the loan amount and the equipment being financed.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="amount" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Requested Loan Amount</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField control={form.control} name="term" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Loan Term (in months)</FormLabel>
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
          </Card>
        </div>

        <div className="mt-8 flex justify-between">
          <Button type="button" onClick={prevStep} disabled={currentStep === 0} variant="outline">
            Back
          </Button>
          
          {currentStep < steps.length - 1 ? (
            <Button type="button" onClick={nextStep}>
              Next Step
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Find Lenders
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
}
