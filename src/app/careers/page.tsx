// File: src/app/careers/page.tsx

'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { recruitmentService } from '@/services/recruitment.service';
import { JobVacancy } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { MapPin, Calendar, DollarSign, Briefcase } from 'lucide-react';
import { formatDate } from '@/utils/dateUtils';
import Link from 'next/link';
import { ApplyJobDialog } from '@/features/recruitment/components/ApplyJobDialog';

/** --- MOCK DATA --- */
const mockVacancies: JobVacancy[] = [
  {
    vacancyId: 'VAC-1001',
    jobTitle: 'Frontend Developer',
    department: 'IT',
    employmentType: 'Full-time',
    location: 'Colombo, Sri Lanka',
    salaryRange: 'LKR 150,000 - 200,000',
    closingDate: '2026-01-31',
    description: 'Develop and maintain web applications using React and TypeScript.',
  },
  {
    vacancyId: 'VAC-1002',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    employmentType: 'Full-time',
    location: 'Colombo, Sri Lanka',
    salaryRange: 'LKR 100,000 - 130,000',
    closingDate: '2026-02-15',
    description: 'Manage recruitment, employee engagement, and HR operations.',
  },
];

export default function CareersPage() {
  const [vacancies, setVacancies] = useState<JobVacancy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVacancy, setSelectedVacancy] = useState<JobVacancy | null>(null);
  const [showApplyDialog, setShowApplyDialog] = useState(false);

  useEffect(() => {
    loadVacancies();
  }, []);

  const loadVacancies = async () => {
    setIsLoading(true);
    try {
      // Try fetching from service
      const data = await recruitmentService.getPublicVacancies?.();
      if (data && data.length > 0) {
        setVacancies(data);
      } else {
        // Use mock if service fails or empty
        setVacancies(mockVacancies);
      }
    } catch (error) {
      console.warn('Using mock vacancies due to service error:', error);
      setVacancies(mockVacancies);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = (vacancy: JobVacancy) => {
    setSelectedVacancy(vacancy);
    setShowApplyDialog(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart HRIS</h1>
              <p className="text-sm text-gray-500">Join Our Team</p>
            </div>
          </div>
          <Link href="/login">
            <Button variant="outline">Employee Login</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Build Your Career With Us
          </h2>
          <p className="text-xl text-gray-300">
            Discover exciting opportunities and join our talented team. We're looking for
            passionate individuals ready to make an impact.
          </p>
        </motion.div>
      </section>

      {/* Vacancies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Open Positions</h3>
          <p className="text-gray-600">
            {vacancies.length} {vacancies.length === 1 ? 'position' : 'positions'} available
          </p>
        </div>

        {vacancies.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="w-full h-full" />}
            title="No Open Positions"
            description="There are currently no job openings. Please check back later for new opportunities."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vacancies.map((vacancy, index) => (
              <motion.div
                key={vacancy.vacancyId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge>{vacancy.department}</Badge>
                      <Badge variant="outline">{vacancy.employmentType || 'Full-time'}</Badge>
                    </div>
                    <CardTitle className="text-xl">{vacancy.jobTitle}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {vacancy.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {vacancy.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 mr-2" />
                        {vacancy.salaryRange}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        Closes: {formatDate(vacancy.closingDate)}
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => handleApply(vacancy)}>
                      Apply Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Smart HRIS. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Apply Dialog */}
      {selectedVacancy && (
        <ApplyJobDialog
          open={showApplyDialog}
          onOpenChange={setShowApplyDialog}
          vacancy={selectedVacancy}
          onSuccess={loadVacancies}
        />
      )}
    </div>
  );
}
