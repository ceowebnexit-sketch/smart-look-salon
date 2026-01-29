
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ReceiptText, 
  Users, 
  Scissors, 
  CreditCard, 
  Wallet, 
  UserRound, 
  Banknote, 
  BarChart3,
  Settings
} from 'lucide-react';

export const CURRENCY = '৳';
export const DATE_FORMAT = 'DD/MM/YYYY';

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { label: 'New Sale', icon: <ShoppingCart size={20} />, path: '/new-sale' },
  { label: 'Sales List', icon: <ReceiptText size={20} />, path: '/sales' },
  { label: 'Customers', icon: <Users size={20} />, path: '/customers' },
  { label: 'Services', icon: <Scissors size={20} />, path: '/services' },
  { label: 'Memberships', icon: <CreditCard size={20} />, path: '/memberships' },
  { label: 'Expenses', icon: <Wallet size={20} />, path: '/expenses' },
  { label: 'Employees', icon: <UserRound size={20} />, path: '/employees' },
  { label: 'Salary', icon: <Banknote size={20} />, path: '/salary' },
  { label: 'Reports', icon: <BarChart3 size={20} />, path: '/reports' },
];

export const SERVICE_CATEGORIES = ['Hair', 'Beard', 'Facial', 'Body Care', 'Nail', 'Spa', 'Other'];
export const EXPENSE_CATEGORIES = ['Rent', 'Salary', 'Marketing', 'Supplies', 'Utilities', 'Maintenance', 'Other'];
