import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function BusinessNews({ businessId }: { businessId?: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest News</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700">This is the news section for business ID: {businessId}</p>
      </CardContent>
    </Card>
  );
}
