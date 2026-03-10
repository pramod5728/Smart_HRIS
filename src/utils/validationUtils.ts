// File: src/utils/validationUtils.ts

import { FILE_UPLOAD } from '@/lib/constants';

/**
 * Validate email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (Sri Lankan format)
 */
export function isValidPhone(phone: string): boolean {
  // Accept formats: 0771234567, +94771234567, 94771234567
  const phoneRegex = /^(\+94|94|0)?[1-9]\d{8}$/;
  const cleaned = phone.replace(/\s/g, '');
  return phoneRegex.test(cleaned);
}

/**
 * Validate NIC (Sri Lankan National Identity Card)
 */
export function isValidNIC(nic: string): boolean {
  // Old format: 9 digits + V/X (e.g., 123456789V)
  // New format: 12 digits (e.g., 199012345678)
  const oldFormat = /^[0-9]{9}[VvXx]$/;
  const newFormat = /^[0-9]{12}$/;
  return oldFormat.test(nic) || newFormat.test(nic);
}

/**
 * Validate file type
 */
export function isValidFileType(file: File, allowedTypes: string[]): boolean {
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  return allowedTypes.includes(extension);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File, maxSizeBytes: number = FILE_UPLOAD.MAX_SIZE_BYTES): boolean {
  return file.size <= maxSizeBytes;
}

/**
 * Validate URL
 */
export function isValidURL(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate date range
 */
export function isValidDateRange(startDate: Date, endDate: Date): boolean {
  return startDate <= endDate;
}

/**
 * Sanitize input (basic XSS prevention)
 */
export function sanitizeInput(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}