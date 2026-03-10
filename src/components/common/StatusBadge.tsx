// File: src/components/common/StatusBadge.tsx

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

interface StatusBadgeProps {
  status: string;
  colorClass?: string;
  label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  colorClass,
  label,
}) => {
  return (
    <Badge
      variant="outline"
      className={cn('font-medium', colorClass)}
    >
      {label || status}
    </Badge>
  );
};