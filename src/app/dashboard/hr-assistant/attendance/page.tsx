// File: src/app/dashboard/hr-assistant/attendance/page.tsx

'use client';

import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';

// Reuse the HR Manager attendance page component
import HRManagerAttendance from '@/app/dashboard/hr-manager/attendance/page';

export default function HRAssistantAttendancePage() {
  return <HRManagerAttendance />;
}