import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ChevronRight,
} from 'lucide-react';
import { getLenders } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LendersPage() {
  const lenders = getLenders();

  const getLogo = (logoId: string) => {
    return PlaceHolderImages.find((img) => img.id === logoId);
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <h1 className="font-semibold text-lg md:text-2xl">Lender Policies</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Lenders & Programs</CardTitle>
          <CardDescription>
            View and manage credit policies for each lender. Policies are managed in <code>src/lib/data.ts</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lender</TableHead>
                <TableHead>Program/Focus</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lenders.map((lender) => {
                const logo = getLogo(lender.logoId);
                return (
                  <TableRow key={lender.id}>
                    <TableCell className="font-medium flex items-center gap-3">
                      {logo ? (
                        <Image src={logo.imageUrl} alt={logo.description} width={100} height={20} className='object-contain h-5' data-ai-hint={logo.imageHint} />
                      ) : (
                        lender.name
                      )}
                    </TableCell>
                    <TableCell>{lender.focus}</TableCell>
                    <TableCell>
                      <Button asChild variant="ghost" size="icon">
                        <Link href={`/lenders/${lender.id}`}>
                          <ChevronRight className="h-4 w-4" />
                          <span className="sr-only">Edit Policy</span>
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
