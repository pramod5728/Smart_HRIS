// File: src/app/dashboard/hr-assistant/leave/page.tsx

'use client';

import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';

// Reuse the HR Manager leave page component
import HRManagerLeave from '@/app/dashboard/hr-manager/leave/page';

export default function HRAssistantLeavePage() {
  return <HRManagerLeave />;
}