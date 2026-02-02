import { getLenderById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PolicyEditor } from "./policy-editor";

export default function LenderDetailPage({ params }: { params: { id: string } }) {
  const lender = getLenderById(params.id);

  if (!lender) {
    notFound();
  }

  const logo = PlaceHolderImages.find((img) => img.id === lender.logoId);

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center gap-4">
        {logo && <Image src={logo.imageUrl} alt={logo.description} width={150} height={30} className="object-contain" data-ai-hint={logo.imageHint} />}
        <h1 className="font-semibold text-lg md:text-2xl">Policy Editor</h1>
      </div>
      <PolicyEditor lender={lender} />
    </main>
  );
}
