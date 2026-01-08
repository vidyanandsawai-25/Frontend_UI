# API Integration Guide - Water Tax Citizen Dashboard

## Overview
This guide explains how to integrate your backend APIs with the Water Tax Citizen Dashboard. The codebase is structured to make API integration straightforward and maintainable.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     page.tsx (Server)                        │
│  - Fetches initial data via Server Actions                  │
│  - Passes data to client components                          │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              DashboardWrapper (Client)                       │
│  - Handles navigation & user interactions                   │
│  - Transforms data for dashboard                            │
│  - Manages client-side state                                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│           DashboardScreenNew (Client)                        │
│  - Pure presentation component                              │
│  - Receives props from wrapper                              │
│  - Handles UI interactions                                  │
└─────────────────────────────────────────────────────────────┘
```

## File Structure

```
src/
├── app/
│   └── water-tax/
│       └── citizen/
│           ├── page.tsx          # Server component - Initial data loading
│           └── actions.ts        # Server actions - API calls
├── components/
│   └── modules/
│       └── water-tax/
│           └── citizen/
│               ├── index.ts      # Exports
│               └── screens/
│                   ├── DashboardWrapper.tsx    # Client wrapper
│                   └── DashboardScreenNew.tsx  # Main dashboard UI
└── lib/
    └── api/
        ├── waterTax.ts           # API client functions
        └── services.ts           # Shared API utilities
```

## Step-by-Step Integration

### 1. Configure API Base URL

Create or update `src/config/api.config.ts`:

```typescript
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
};

export const API_ENDPOINTS = {
  // Authentication
  login: '/api/v1/auth/login',
  verifyOtp: '/api/v1/auth/verify-otp',
  logout: '/api/v1/auth/logout',
  
  // User & Properties
  getUserProperties: '/api/v1/citizen/properties',
  getPropertyDetails: '/api/v1/citizen/properties/:propertyId',
  
  // Connections
  getConnections: '/api/v1/connections',
  getConnectionDetails: '/api/v1/connections/:connectionId',
  
  // Bills
  getBills: '/api/v1/bills',
  getBillDetails: '/api/v1/bills/:billId',
  
  // Payments
  initiatePayment: '/api/v1/payments/initiate',
  verifyPayment: '/api/v1/payments/verify',
  getPaymentHistory: '/api/v1/payments/history',
  
  // Water Usage
  getUsageHistory: '/api/v1/usage/history',
  getUsageStats: '/api/v1/usage/stats',
  submitReading: '/api/v1/usage/submit-reading',
  
  // Grievances
  getGrievances: '/api/v1/grievances',
  createGrievance: '/api/v1/grievances',
  getGrievanceDetails: '/api/v1/grievances/:grievanceId',
  
  // Activity
  getRecentActivity: '/api/v1/activity/recent',
};
```

### 2. Create API Client

Create `src/lib/api/client.ts`:

```typescript
import { API_CONFIG } from '@/config/api.config';

interface RequestConfig extends RequestInit {
  params?: Record<string, string | number>;
}

/**
 * Base API client with error handling
 */
export class APIClient {
  private baseUrl: string;
  private defaultHeaders: HeadersInit;

  constructor(baseUrl: string = API_CONFIG.baseUrl) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = API_CONFIG.headers;
  }

  /**
   * Get authentication token from session/cookie
   */
  private getAuthToken(): string | null {
    // TODO: Implement based on your auth strategy
    // Option 1: From cookie
    // return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1] || null;
    
    // Option 2: From localStorage
    // return localStorage.getItem('authToken');
    
    // Option 3: From session storage
    // return sessionStorage.getItem('authToken');
    
    return null;
  }

  /**
   * Build full URL with query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(endpoint, this.baseUrl);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    
    return url.toString();
  }

  /**
   * Make API request with error handling
   */
  private async request<T>(
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<T> {
    const { params, ...fetchConfig } = config;
    const url = this.buildUrl(endpoint, params);
    
    // Add authentication header if token exists
    const token = this.getAuthToken();
    const headers = new Headers(this.defaultHeaders);
    
    if (token) {
      headers.append('Authorization', `Bearer ${token}`);
    }
    
    // Merge with custom headers
    if (fetchConfig.headers) {
      Object.entries(fetchConfig.headers).forEach(([key, value]) => {
        headers.append(key, value as string);
      });
    }

    try {
      const response = await fetch(url, {
        ...fetchConfig,
        headers,
        signal: AbortSignal.timeout(API_CONFIG.timeout),
      });

      // Handle non-OK responses
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new APIError(
          error.message || `HTTP ${response.status}: ${response.statusText}`,
          response.status,
          error
        );
      }

      // Parse and return JSON response
      return await response.json();
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      
      // Handle network errors
      throw new APIError(
        error instanceof Error ? error.message : 'Network request failed',
        0,
        error
      );
    }
  }

  /**
   * HTTP Methods
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'GET' });
  }

  async post<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async patch<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  }
}

/**
 * Custom API Error class
 */
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public data?: any
  ) {
    super(message);
    this.name = 'APIError';
  }

  get isClientError(): boolean {
    return this.statusCode >= 400 && this.statusCode < 500;
  }

  get isServerError(): boolean {
    return this.statusCode >= 500;
  }

  get isNetworkError(): boolean {
    return this.statusCode === 0;
  }
}

// Export singleton instance
export const apiClient = new APIClient();
```

### 3. Create Water Tax API Functions

Create `src/lib/api/waterTax.ts`:

```typescript
import { apiClient, APIError } from './client';
import { API_ENDPOINTS } from '@/config/api.config';

/**
 * Water Tax API Functions
 * 
 * These functions handle all API calls for the water tax module.
 * Each function includes:
 * - Type-safe parameters and return values
 * - Error handling
 * - Request/response transformation
 */

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface Connection {
  id: string;
  propertyId: string;
  address: string;
  type: 'Residential' | 'Commercial' | 'Industrial';
  status: 'Active' | 'Inactive' | 'Suspended';
  meterNumber: string;
  consumption: number;
  pendingDemand: number;
  currentDemand: number;
  dueDate: string;
  size: string;
}

export interface Bill {
  id: string;
  connectionId: string;
  propertyNumber: string;
  consumerNumber: string;
  amount: number;
  dueAmount: number;
  status: 'Pending' | 'Paid' | 'Overdue';
  billDate: string;
  dueDate: string;
  paidDate?: string;
}

export interface PaymentRequest {
  connectionIds: string[];
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet';
  returnUrl: string;
}

export interface PaymentResponse {
  transactionId: string;
  status: 'initiated' | 'success' | 'failed';
  paymentUrl?: string;
  message: string;
}

export interface UsageStats {
  currentMonth: number;
  previousMonth: number;
  average: number;
  trend: 'up' | 'down' | 'stable';
  history: Array<{
    month: string;
    usage: number;
  }>;
}

export interface Activity {
  id: number;
  type: 'payment' | 'bill' | 'connection' | 'grievance';
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * Fetch all connections for a property
 */
export async function getConnections(propertyId: string): Promise<Connection[]> {
  try {
    const response = await apiClient.get<{ connections: Connection[] }>(
      API_ENDPOINTS.getConnections,
      { params: { propertyId } }
    );
    return response.connections;
  } catch (error) {
    console.error('Failed to fetch connections:', error);
    throw error;
  }
}

/**
 * Fetch connection details by ID
 */
export async function getConnectionDetails(connectionId: string): Promise<Connection> {
  try {
    const endpoint = API_ENDPOINTS.getConnectionDetails.replace(':connectionId', connectionId);
    return await apiClient.get<Connection>(endpoint);
  } catch (error) {
    console.error('Failed to fetch connection details:', error);
    throw error;
  }
}

/**
 * Fetch bills for connections
 */
export async function getBills(params: {
  propertyId?: string;
  connectionId?: string;
  status?: 'Pending' | 'Paid' | 'Overdue';
}): Promise<Bill[]> {
  try {
    const response = await apiClient.get<{ bills: Bill[] }>(
      API_ENDPOINTS.getBills,
      { params }
    );
    return response.bills;
  } catch (error) {
    console.error('Failed to fetch bills:', error);
    throw error;
  }
}

/**
 * Initiate payment for selected connections
 */
export async function initiatePayment(request: PaymentRequest): Promise<PaymentResponse> {
  try {
    return await apiClient.post<PaymentResponse>(
      API_ENDPOINTS.initiatePayment,
      request
    );
  } catch (error) {
    console.error('Failed to initiate payment:', error);
    throw error;
  }
}

/**
 * Verify payment status
 */
export async function verifyPayment(transactionId: string): Promise<PaymentResponse> {
  try {
    return await apiClient.post<PaymentResponse>(
      API_ENDPOINTS.verifyPayment,
      { transactionId }
    );
  } catch (error) {
    console.error('Failed to verify payment:', error);
    throw error;
  }
}

/**
 * Fetch water usage statistics
 */
export async function getUsageStats(connectionId: string): Promise<UsageStats> {
  try {
    return await apiClient.get<UsageStats>(
      API_ENDPOINTS.getUsageStats,
      { params: { connectionId } }
    );
  } catch (error) {
    console.error('Failed to fetch usage stats:', error);
    throw error;
  }
}

/**
 * Submit meter reading
 */
export async function submitReading(data: {
  connectionId: string;
  reading: number;
  photo?: File;
}): Promise<{ success: boolean; message: string }> {
  try {
    const formData = new FormData();
    formData.append('connectionId', data.connectionId);
    formData.append('reading', data.reading.toString());
    if (data.photo) {
      formData.append('photo', data.photo);
    }

    return await apiClient.post(API_ENDPOINTS.submitReading, formData);
  } catch (error) {
    console.error('Failed to submit reading:', error);
    throw error;
  }
}

/**
 * Fetch recent activity
 */
export async function getRecentActivity(propertyId: string): Promise<Activity[]> {
  try {
    const response = await apiClient.get<{ activities: Activity[] }>(
      API_ENDPOINTS.getRecentActivity,
      { params: { propertyId, limit: 10 } }
    );
    return response.activities;
  } catch (error) {
    console.error('Failed to fetch recent activity:', error);
    throw error;
  }
}

/**
 * Fetch payment history
 */
export async function getPaymentHistory(params: {
  propertyId?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
}): Promise<any[]> {
  try {
    const response = await apiClient.get<{ payments: any[] }>(
      API_ENDPOINTS.getPaymentHistory,
      { params }
    );
    return response.payments;
  } catch (error) {
    console.error('Failed to fetch payment history:', error);
    throw error;
  }
}
```

### 4. Update Server Actions

Update `src/app/water-tax/citizen/actions.ts`:

```typescript
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getConnections, getBills } from "@/lib/api/waterTax";
import type { WaterConnectionSummary, WaterCitizenCandidate } from "@/types/water-tax.types";

/**
 * Get citizen candidate with real API data
 */
export async function getCitizenCandidateForSession(): Promise<WaterCitizenCandidate | null> {
  try {
    // Get session from cookie
    const session = await getCitizenSession();
    if (!session) return null;

    // TODO: Replace with actual API call
    // const userData = await fetch(`${API_URL}/user/${session.userId}`);
    // const connections = await getConnections(userData.propertyId);

    // For now, return mock data
    // Replace this with actual API integration
    return {
      displayName: "Rahul Patil",
      connections: mockConnections,
    };
  } catch (error) {
    console.error('Failed to get citizen candidate:', error);
    return null;
  }
}

// ... rest of your existing actions
```

### 5. Integrate APIs in DashboardWrapper

Update `src/components/modules/water-tax/citizen/screens/DashboardWrapper.tsx`:

```typescript
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardScreen } from "./DashboardScreenNew";
import { getConnections, getBills, getUsageStats, getRecentActivity } from "@/lib/api/waterTax";
import type { WaterConnectionSummary } from "@/types/water-tax.types";

export function DashboardWrapper({ 
  citizenName, 
  connections: initialConnections,
  mobileNumber = "9876543210"
}: DashboardWrapperProps) {
  const router = useRouter();
  
  // State for API data
  const [connections, setConnections] = useState(initialConnections);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch additional data on mount
  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        
        const propertyId = connections[0]?.propertyNo;
        if (!propertyId) return;

        // Fetch all necessary data in parallel
        const [billsData, activityData] = await Promise.all([
          getBills({ propertyId }),
          getRecentActivity(propertyId),
        ]);

        setBills(billsData);
        // Store other data as needed
        
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, [connections]);

  // ... rest of component
}
```

## Environment Variables

Add to `.env.local`:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
NEXT_PUBLIC_API_TIMEOUT=30000

# Payment Gateway (if applicable)
NEXT_PUBLIC_PAYMENT_GATEWAY_KEY=your_key_here

# Feature Flags
NEXT_PUBLIC_ENABLE_PAYMENTS=true
NEXT_PUBLIC_ENABLE_GRIEVANCES=true
```

## Error Handling

Implement consistent error handling:

```typescript
try {
  const data = await apiCall();
  // Success handling
} catch (error) {
  if (error instanceof APIError) {
    if (error.statusCode === 401) {
      // Redirect to login
      router.push('/water-tax/citizen?view=login');
    } else if (error.statusCode === 403) {
      // Show permission error
      toast.error('You don't have permission to perform this action');
    } else if (error.isServerError) {
      // Show server error
      toast.error('Server error. Please try again later.');
    } else {
      // Show generic error
      toast.error(error.message);
    }
  }
}
```

## Testing APIs

Create test utilities in `src/lib/api/__tests__/waterTax.test.ts`:

```typescript
import { describe, it, expect, vi } from 'vitest';
import { getConnections, getBills } from '../waterTax';

describe('Water Tax API', () => {
  it('should fetch connections', async () => {
    const connections = await getConnections('PROP-001');
    expect(connections).toBeInstanceOf(Array);
  });

  it('should handle API errors', async () => {
    await expect(getConnections('invalid')).rejects.toThrow();
  });
});
```

## Security Considerations

1. **Never expose API keys** in client-side code
2. **Use HTTPS** for all API calls
3. **Validate all user inputs** before sending to API
4. **Implement rate limiting** on API calls
5. **Handle authentication tokens securely**
6. **Sanitize API responses** before displaying

## Performance Optimization

1. **Cache API responses** where appropriate
2. **Use pagination** for large datasets
3. **Implement request debouncing** for search/filter
4. **Use React Query or SWR** for data fetching
5. **Prefetch data** for better UX

## Next Steps

1. ✅ Set up API base URL and endpoints
2. ✅ Create API client with error handling
3. ✅ Implement individual API functions
4. ✅ Update server actions with real APIs
5. ✅ Integrate APIs in dashboard components
6. ✅ Add loading states and error handling
7. ✅ Test all API integrations
8. ✅ Deploy to production

For questions or issues, refer to the main DASHBOARD_README.md
