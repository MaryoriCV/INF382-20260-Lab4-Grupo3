
import React from 'react';
import { Contact, Account, Service } from './types';

export const MOCK_ACCOUNTS: Account[] = [
  { id: '1', type: 'Cuenta Sueldo', balance: 500.10, number: '************84' },
  { id: '2', type: 'Cuenta de Ahorros', balance: 500.10, number: '**** **** **** 9016' },
  { id: '3', type: 'Cuenta Simple', balance: 500.10, number: '************22' },
];

export const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Antonio', phone: '999 999 999', initials: 'A' },
  { id: '2', name: 'Beatriz', phone: '988 888 888', initials: 'B' },
  { id: '3', name: 'Cookie', phone: '977 777 777', initials: 'C' },
  { id: '4', name: 'Davila', phone: '966 666 666', initials: 'D' },
];

export const Icons = {
  Logo: () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4L4 10L16 16L28 10L16 4Z" fill="black"/>
      <path d="M4 16L16 22L28 16" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 22L16 28L28 22" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Send: () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" />
    </svg>
  ),
  QR: () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  Water: () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  Lock: () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Eye: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Back: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Bag: () => (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
    </svg>
  ),
  Transfer: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 1l4 4-4 4M3 5h18M7 23l-4-4 4-4M21 19H3" />
    </svg>
  )
};

export const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'Luz del Sur', provider: 'Luz' },
  { id: '2', name: 'Pluz', provider: 'Luz' },
  { id: '3', name: 'Luz del norte', provider: 'Luz' },
  { id: '4', name: 'Blanca Luz', provider: 'Luz' },
];
