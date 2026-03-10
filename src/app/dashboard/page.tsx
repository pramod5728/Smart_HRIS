// File: src/app/dashboard/page.tsx

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { getDefaultRoute } from '@/lib/auth';

export default function DashboardPage() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  // Removed auth-based redirect; render UI directly for testing
  return null; // or return the desired dashboard content/UI if available
}