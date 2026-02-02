'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import type { Lender, PolicyCriterion } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

function CriterionInput({ criterion }: { criterion: PolicyCriterion }) {
  const [value, setValue] = useState(criterion.value);

  const renderInput = () => {
    if (typeof criterion.value === 'number') {
      return <Input id={criterion.key} type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} />;
    }
    if (typeof criterion.value === 'boolean') {
      return <Switch id={criterion.key} checked={value} onCheckedChange={setValue} />;
    }
    if (Array.isArray(criterion.value)) {
        return <Textarea id={criterion.key} value={value.join(', ')} onChange={(e) => setValue(e.target.value.split(',').map(s => s.trim()))} placeholder="comma, separated, values" />;
    }
    return <Input id={criterion.key} value={value} onChange={(e) => setValue(e.target.value)} />;
  };

  return (
    <div className="grid w-full items-center gap-1.5">
      <Label htmlFor={criterion.key}>{criterion.name}</Label>
      {renderInput()}
    </div>
  );
}

export function PolicyEditor({ lender }: { lender: Lender }) {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: 'Policies Saved',
      description: `Changes for ${lender.name} have been saved successfully.`,
    });
  };

  return (
    <Tabs defaultValue="general" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="credit">Credit</TabsTrigger>
        <TabsTrigger value="restrictions">Restrictions</TabsTrigger>
      </TabsList>
      
      <TabsContent value="general">
        <Card>
          <CardHeader>
            <CardTitle>General Policies</CardTitle>
            <CardDescription>
              Set general loan and business requirements.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {lender.policy.general.map((criterion) => (
              <CriterionInput key={criterion.key} criterion={criterion} />
            ))}
          </CardContent>
          <CardFooter>
            <Button onClick={handleSave}>Save Changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>
      
      <TabsContent value="credit">
        <Card>
          <CardHeader>
            <CardTitle>Credit Policies</CardTitle>
            <CardDescription>
              Define credit score and history requirements.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {lender.policy.credit.map((criterion) => (
              <CriterionInput key={criterion.key} criterion={criterion} />
            ))}
          </CardContent>
          <CardFooter>
            <Button onClick={handleSave}>Save Changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="restrictions">
        <Card>
          <CardHeader>
            <CardTitle>Restrictions</CardTitle>
            <CardDescription>
              List restricted states, industries, or equipment types.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {lender.policy.restrictions.map((criterion) => (
              <CriterionInput key={criterion.key} criterion={criterion} />
            ))}
          </CardContent>
          <CardFooter>
            <Button onClick={handleSave}>Save Changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
