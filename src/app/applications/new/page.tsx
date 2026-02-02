import { ApplicationForm } from "./application-form";

export default function NewApplicationPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-semibold text-lg md:text-2xl">New Loan Application</h1>
      </div>
      <ApplicationForm />
    </main>
  );
}
