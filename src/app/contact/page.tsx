import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { StructuredData } from '@/components/StructuredData';
import { createStructuredDataGraph, getOrganizationJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Contact | Shieldify IP',
  description: 'Submit a brand protection case or contact our team for trademark, copyright, and brand abuse enforcement support.',
};

const FormWrapper = dynamic(() => import('./FormWrapper'));

export default function ContactPage() {
  const structuredData = createStructuredDataGraph(getOrganizationJsonLd());

  return (
    <>
      <StructuredData data={structuredData} />
      <Suspense fallback={null}>
        <FormWrapper />
      </Suspense>
    </>
  );
}
