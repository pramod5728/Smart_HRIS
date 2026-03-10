// File: src/app/dashboard/hr-manager/recruitment/page.tsx

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Plus,
  Briefcase,
  Users,
  Eye,
  Calendar,
  MapPin,
} from 'lucide-react';

import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate } from '@/utils/dateUtils';
import { VacancyStatus, ApplicationStatus } from '@/types';

/* ================= MOCK HELPERS ================= */

const PAGE_SIZE = 5;

const generateAIScore = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash % 51) + 45; // 45–95
};

const paginate = <T,>(data: T[], page: number) => {
  const start = (page - 1) * PAGE_SIZE;
  return data.slice(start, start + PAGE_SIZE);
};

/* ================= MOCK DATA ================= */

const mockVacancies = [
  {
    vacancyId: 'vac-001',
    jobTitle: 'Software Engineer',
    department: 'Engineering',
    location: 'Colombo',
    closingDate: '2026-02-15',
    status: VacancyStatus.OPEN,
    applicationCount: 14,
  },
  {
    vacancyId: 'vac-002',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    location: 'Kandy',
    closingDate: '2026-02-10',
    status: VacancyStatus.OPEN,
    applicationCount: 7,
  },
  {
    vacancyId: 'vac-003',
    jobTitle: 'UI/UX Designer',
    department: 'Product',
    location: 'Remote',
    closingDate: '2026-02-20',
    status: VacancyStatus.OPEN,
    applicationCount: 9,
  },
  {
    vacancyId: 'vac-004',
    jobTitle: 'QA Engineer',
    department: 'Engineering',
    location: 'Galle',
    closingDate: '2026-02-25',
    status: VacancyStatus.OPEN,
    applicationCount: 5,
  },
  {
    vacancyId: 'vac-005',
    jobTitle: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Colombo',
    closingDate: '2026-03-01',
    status: VacancyStatus.OPEN,
    applicationCount: 11,
  },
  {
    vacancyId: 'vac-006',
    jobTitle: 'Business Analyst',
    department: 'Operations',
    location: 'Colombo',
    closingDate: '2026-03-05',
    status: VacancyStatus.OPEN,
    applicationCount: 6,
  },
];

const mockApplications = [
  'Nimal Perera',
  'Saman Fernando',
  'Kavindu Silva',
  'Isuru Jayasinghe',
  'Tharindu Weerasinghe',
  'Chamod Lakshan',
  'Pasindu Bandara',
  'Shehan Madushan',
].map((name, index) => {
  const aiScore = generateAIScore(name);

  return {
    applicationId: `app-${index + 1}`,
    candidateName: name,
    aiScore,
    status:
      aiScore >= 75
        ? ApplicationStatus.SHORTLISTED
        : aiScore >= 55
        ? ApplicationStatus.REVIEW_REQUIRED
        : ApplicationStatus.REJECTED,
    vacancy: mockVacancies[index % mockVacancies.length],
  };
});

/* ================= COMPONENT ================= */

export default function RecruitmentPage() {
  const router = useRouter();

  const [vacancyPage, setVacancyPage] = useState(1);
  const [applicationPage, setApplicationPage] = useState(1);

  const activeVacancies = mockVacancies;
  const pendingApplications = mockApplications.filter(
    (a) =>
      a.status === ApplicationStatus.REVIEW_REQUIRED ||
      a.status === ApplicationStatus.PENDING
  );

  const paginatedVacancies = paginate(activeVacancies, vacancyPage);
  const paginatedApplications = paginate(mockApplications, applicationPage);

  const totalVacancyPages = Math.ceil(activeVacancies.length / PAGE_SIZE);
  const totalApplicationPages = Math.ceil(mockApplications.length / PAGE_SIZE);

  const stats = [
    {
      title: 'Active Vacancies',
      value: activeVacancies.length,
      icon: <Briefcase className="h-6 w-6" />,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Applications',
      value: mockApplications.length,
      icon: <Users className="h-6 w-6" />,
      color: 'bg-green-500',
    },
    {
      title: 'Pending Review',
      value: pendingApplications.length,
      icon: <Eye className="h-6 w-6" />,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recruitment Management"
        description="Manage job vacancies and applications"
        action={{
          label: 'Post New Vacancy',
          onClick: () =>
            router.push('/dashboard/hr-manager/recruitment/vacancies/new'),
          icon: <Plus className="h-4 w-4" />,
        }}
      />

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Vacancies */}
      <Card>
        <CardHeader className="flex-row justify-between">
          <CardTitle>Active Vacancies</CardTitle>
          <Link href="/dashboard/hr-manager/recruitment/vacancies">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </CardHeader>

        <CardContent>
          {paginatedVacancies.length === 0 ? (
            <EmptyState title="No vacancies" />
          ) : (
            <>
              <div className="space-y-4">
                {paginatedVacancies.map((vacancy) => (
                  <div
                    key={vacancy.vacancyId}
                    className="p-4 border rounded-lg flex justify-between hover:bg-gray-50"
                  >
                    <div>
                      <h3 className="font-semibold">{vacancy.jobTitle}</h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {vacancy.location}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(vacancy.closingDate)}
                        </span>
                        <Badge>{vacancy.department}</Badge>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        {vacancy.applicationCount}
                      </p>
                      <p className="text-xs text-gray-500">Applications</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-end gap-2 mt-4">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={vacancyPage === 1}
                  onClick={() => setVacancyPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={vacancyPage === totalVacancyPages}
                  onClick={() => setVacancyPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Recent Applications */}
      <Card>
        <CardHeader className="flex-row justify-between">
          <CardTitle>Recent Applications</CardTitle>
          <Link href="/dashboard/hr-manager/recruitment/applications">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </CardHeader>

        <CardContent>
          <>
            <div className="space-y-3">
              {paginatedApplications.map((app) => (
                <div
                  key={app.applicationId}
                  className="p-3 border rounded-lg flex justify-between hover:bg-gray-50"
                >
                  <div>
                    <h4 className="font-medium">{app.candidateName}</h4>
                    <p className="text-sm text-gray-600">
                      Applied for: {app.vacancy.jobTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-semibold">{app.aiScore}%</p>
                      <p className="text-xs text-gray-500">AI Score</p>
                    </div>

                    <Badge
                      className={
                        app.aiScore >= 75
                          ? 'bg-green-50 text-green-700'
                          : app.aiScore >= 55
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-red-50 text-red-700'
                      }
                    >
                      {app.status}
                    </Badge>

                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-end gap-2 mt-4">
              <Button
                size="sm"
                variant="outline"
                disabled={applicationPage === 1}
                onClick={() => setApplicationPage((p) => p - 1)}
              >
                Previous
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={applicationPage === totalApplicationPages}
                onClick={() => setApplicationPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </>
        </CardContent>
      </Card>
    </div>
  );
}
