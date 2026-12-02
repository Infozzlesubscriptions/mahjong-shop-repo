import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImageUrl(path: string | undefined | null): string {
  if (!path) return '';
  if (path.startsWith('http')) return path; // Absolute URL
  if (path.startsWith('/uploads')) {
    // Backend uploaded file
    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    // Ensure we don't end up with http://localhost:4000//uploads/...
    const base = API_BASE.endsWith('/') ? API_BASE.slice(0, -1) : API_BASE;
    return `${base}${path}`;
  }
  // Local frontend public asset (e.g. /game-goulash.jpg)
  return path;
}

export function formatTime12h(timeStr: string | undefined | null): string {
  if (!timeStr) return "";
  const match = timeStr.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return timeStr;
  let hour = parseInt(match[1], 10);
  const minutes = match[2];
  const ampm = hour >= 12 ? 'pm' : 'am';
  hour = hour % 12;
  hour = hour ? hour : 12;
  
  if (minutes === '00') {
    return `${hour}h ${ampm}`;
  } else {
    return `${hour}h${minutes} ${ampm}`;
  }
}

export function formatTimeAMPM(timeStr: string | undefined | null): string {
  if (!timeStr) return "";
  if (timeStr.toLowerCase().includes('am') || timeStr.toLowerCase().includes('pm')) {
    return timeStr;
  }
  const match = timeStr.match(/^(\d{1,2}):(\d{2})/);
  if (!match) return timeStr;
  let hour = parseInt(match[1], 10);
  const minutes = match[2];
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12;
  return `${hour}:${minutes} ${ampm}`;
}
