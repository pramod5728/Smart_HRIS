// File: src/app/dashboard/hr-assistant/recruitment/page.tsx

'use client';

import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';

// Reuse the HR Manager recruitment page component
import HRManagerRecruitment from '@/app/dashboard/hr-manager/recruitment/page';

export default function HRAssistantRecruitmentPage() {
  return <HRManagerRecruitment />;
}