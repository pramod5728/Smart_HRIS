// File: src/features/recruitment/components/ApplicationReviewCard.tsx

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { JobApplication, ApplicationStatus } from '@/types';
import { formatDate } from '@/utils/dateUtils';
import { Mail, Phone, FileText, CheckCircle, XCircle, Eye } from 'lucide-react';
import { STATUS_COLORS } from '@/lib/constants';

interface ApplicationReviewCardProps {
  application: JobApplication;
  onShortlist?: (id: string) => void;
  onReject?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  isLoading?: boolean;
}

export const ApplicationReviewCard: React.FC<ApplicationReviewCardProps> = ({
  application,
  onShortlist,
  onReject,
  onViewDetails,
  isLoading = false,
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 75) return 'bg-green-100';
    if (score >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-1">{application.candidateName}</CardTitle>
            <p className="text-sm text-gray-600">{application.vacancy?.jobTitle}</p>
          </div>
          <div className={`${getScoreBgColor(application.aiScore)} px-3 py-2 rounded-lg text-center`}>
            <p className={`text-2xl font-bold ${getScoreColor(application.aiScore)}`}>
              {application.aiScore}%
            </p>
            <p className="text-xs text-gray-600">AI Score</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {/* Contact Info */}
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="h-4 w-4 mr-2" />
            {application.candidateEmail}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="h-4 w-4 mr-2" />
            {application.candidatePhone}
          </div>

          {/* Status Badge */}
          <div className="flex items-center space-x-2">
            <Badge
              variant="outline"
              className={STATUS_COLORS.APPLICATION[application.status]}
            >
              {application.status}
            </Badge>
            <span className="text-xs text-gray-500">
              Applied: {formatDate(application.applicationDate)}
            </span>
          </div>

          {/* Extracted Skills (if available) */}
          {application.extractedData?.skills && application.extractedData.skills.length > 0 && (
            <div className="pt-2">
              <p className="text-xs text-gray-600 mb-2">Skills Detected:</p>
              <div className="flex flex-wrap gap-1">
                {application.extractedData.skills.slice(0, 5).map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {application.extractedData.skills.length > 5 && (
                  <Badge variant="secondary" className="text-xs">
                    +{application.extractedData.skills.length - 5} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-2 pt-3">
            {onViewDetails && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails(application.applicationId)}
              >
                <Eye className="h-4 w-4 mr-1" />
                View Details
              </Button>
            )}
            
            {application.status === ApplicationStatus.PENDING ||
            application.status === ApplicationStatus.QUALIFIED ||
            application.status === ApplicationStatus.REVIEW_REQUIRED ? (
              <>
                {onShortlist && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onShortlist(application.applicationId)}
                    disabled={isLoading}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Shortlist
                  </Button>
                )}
                {onReject && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onReject(application.applicationId)}
                    disabled={isLoading}
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                )}
              </>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};