'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';
import { extractLenderPolicyFromPdf } from './actions';
import { Textarea } from '@/components/ui/textarea';

export function PolicyParser() {
    const { toast } = useToast();
    const [isParsing, setIsParsing] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [extractedJson, setExtractedJson] = useState('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
        } else {
            setFile(null);
            toast({
                variant: 'destructive',
                title: 'Invalid File Type',
                description: 'Please select a PDF file.',
            });
        }
    };

    const handleParse = async () => {
        if (!file) {
            toast({
                variant: 'destructive',
                title: 'No File Selected',
                description: 'Please select a PDF file to parse.',
            });
            return;
        }

        setIsParsing(true);
        setExtractedJson('');
        toast({
            title: 'Parsing PDF...',
            description: 'The AI is analyzing the document. This may take a moment.',
        });

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            const pdfDataUri = reader.result as string;
            const result = await extractLenderPolicyFromPdf(pdfDataUri);

            setIsParsing(false);
            if (result.data) {
                setExtractedJson(result.data);
                toast({
                    title: 'Parsing Complete',
                    description: 'The extracted policy is shown below.',
                });
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Parsing Failed',
                    description: result.error || 'An unknown error occurred.',
                });
            }
        };
        reader.onerror = (error) => {
            setIsParsing(false);
            console.error('FileReader error:', error);
            toast({
                variant: 'destructive',
                title: 'File Read Error',
                description: 'Could not read the selected file.',
            });
        };
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>AI-Powered Policy Parser</CardTitle>
                <CardDescription>
                    Upload a lender's PDF guidelines to automatically extract their credit policies into a structured format.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="pdf-upload">Lender Guideline PDF</Label>
                    <Input id="pdf-upload" type="file" accept="application/pdf" onChange={handleFileChange} />
                </div>
                {extractedJson && (
                     <div className="space-y-2">
                        <Label htmlFor="json-output">Extracted Policy (JSON)</Label>
                        <Textarea 
                            id="json-output"
                            readOnly 
                            value={extractedJson} 
                            className="h-96 font-mono text-xs" 
                            placeholder="Extracted JSON will appear here..."
                        />
                        <p className="text-sm text-muted-foreground">
                            Copy this JSON and add it to the `lenders` array in `src/lib/data.ts`.
                        </p>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                <Button onClick={handleParse} disabled={isParsing || !file}>
                    {isParsing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                    Parse Document
                </Button>
            </CardFooter>
        </Card>
    );
}
