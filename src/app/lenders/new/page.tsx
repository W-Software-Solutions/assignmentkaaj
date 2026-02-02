import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function NewLenderPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-semibold text-lg md:text-2xl">Add New Lender</h1>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Managing Lenders</CardTitle>
            <CardDescription>
                To add, edit, or remove lender policies, please modify the `lenders` array in the following file:
                <pre className="mt-4 p-2 bg-muted rounded-md text-sm">src/lib/data.ts</pre>
                This file serves as the central data source for all lender information in the application.
            </CardDescription>
        </CardHeader>
      </Card>
    </main>
  );
}
