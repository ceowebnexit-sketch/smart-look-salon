
export type PaymentMethod = 'Cash' | 'bKash' | 'Nagad' | 'Bank';

export interface MembershipTier {
  id: string;
  name: string;
  phone: string; // Linked by phone number
  customerName: string;
  discountPercentage: number;
  startDate: string;
  expiryDate: string;
  isActive: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  visits: number;
  totalSpent: number;
  lastVisit?: string;
  membershipId?: string; // Links to membership collection
}

export interface Service {
  id: string;
  name: string;
  category: string;
  type: 'Single' | 'Package';
  price: number;
  description: string;
  isAddOn: boolean;
  packageServices?: string[];
  discountType: 'None' | 'Percentage' | 'Fixed';
  discountValue: number;
}

export interface SaleItem {
  serviceId: string;
  name: string;
  quantity: number;
  price: number;
  originalPrice: number;
}

export interface Sale {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: SaleItem[];
  subtotal: number;
  discountAmount: number;
  discountType?: 'None' | 'Percentage' | 'Fixed' | 'Membership';
  discountValue?: number;
  total: number;
  paymentMethod: PaymentMethod;
  timestamp: string;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  paymentMethod: PaymentMethod;
  description: string;
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  role: 'Staff' | 'Manager';
  baseSalary: number;
  joinDate: string;
  isActive: boolean;
}

export interface SalaryPayment {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  amount: number;
  paymentMethod: PaymentMethod;
  date: string;
  notes?: string;
}
