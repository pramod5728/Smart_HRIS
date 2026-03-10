// File: src/app/page.tsx

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

// Frontend testing: disable auth-based routing
export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // For testing, either do nothing or navigate to a default route:
    // router.push('/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <LoadingSpinner size="lg" />
    </div>
  );
}