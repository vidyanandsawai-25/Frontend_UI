"use client";

import { useRouter } from "next/navigation";
import { DashboardScreen } from "./DashboardScreenNew";
import CivicRibbon from "./CivicRibbon";
import type { WaterConnectionSummary } from "@/types/water-tax.types";

interface DashboardWrapperProps {
  citizenName: string;
  connections: WaterConnectionSummary[];
  mobileNumber?: string;
}

/**
 * DashboardWrapper Component
 * 
 * This component serves as a bridge between the server-side page.tsx and the client-side DashboardScreen.
 * It handles:
 * - User session management
 * - Client-side navigation
 * - Data transformation for the dashboard
 * 
 * API Integration Ready:
 * - Add your API calls here for fetching real-time data
 * - Transform API responses to match dashboard requirements
 * - Handle loading states and errors
 */
export function DashboardWrapper({ 
  citizenName, 
  connections,
  mobileNumber = "9876543210" // TODO: Get from session/API
}: DashboardWrapperProps) {
  const router = useRouter();

  // TODO: Replace with actual API calls
  // Example: const { data: bills } = useBills(propertyId);
  // Example: const { data: usage } = useWaterUsage(propertyId);

  // Group connections by property for multi-property support
  const propertiesByNumber = connections.reduce((acc, conn) => {
    if (!acc[conn.propertyNo]) {
      acc[conn.propertyNo] = {
        propertyNumber: conn.propertyNo,
        address: conn.addressLine,
        ward: conn.ward,
        connections: [],
      };
    }
    acc[conn.propertyNo].connections.push(conn);
    return acc;
  }, {} as Record<string, any>);

  const allProperties = Object.values(propertiesByNumber).map((prop: any) => ({
    propertyNumber: prop.propertyNumber,
    address: prop.address,
    ward: prop.ward,
    connectionCount: prop.connections.length,
  }));

  // User object matching dashboard expectations
  const user = {
    name: citizenName,
    mobile: mobileNumber,
    selectedProperty: connections[0]?.propertyNo || "",
    propertyNumber: connections[0]?.propertyNo || "",
    allProperties: allProperties,
    connections: connections, // Pass all connections for reference
  };

  /**
   * Handle user logout
   * TODO: Add API call to invalidate session
   */
  const handleLogout = async () => {
    try {
      // TODO: Call logout API
      // await fetch('/api/auth/logout', { method: 'POST' });
      
      // Clear client-side session if needed
      // sessionStorage.clear();
      // localStorage.removeItem('userToken');
      
      // Redirect to landing page
      router.push("/water-tax/citizen?view=landing");
    } catch (error) {
      console.error("Logout error:", error);
      // Still redirect even if API fails
      router.push("/water-tax/citizen?view=landing");
    }
  };

  /**
   * Handle navigation between different sections
   * This keeps the URL-based navigation pattern for better UX
   * 
   * TODO: Add navigation guards if needed
   * TODO: Add analytics tracking for navigation events
   */
  const handleNavigate = (screen: string) => {
    // Map of screen IDs to view query parameters
    const screenRoutes: Record<string, string> = {
      dashboard: "dashboard",
      connections: "connections",
      newConnection: "new-connection",
      trackStatus: "track-status",
      grievances: "grievances",
      payBills: "pay-bills",
      submitReading: "submit-reading",
      passbook: "passbook",
      calculator: "calculator",
      history: "history",
      downloads: "downloads",
      support: "support",
      rti: "rti",
    };

    const viewParam = screenRoutes[screen] || screen;
    
    // Navigate with view parameter
    router.push(`/water-tax/citizen?view=${viewParam}`);
    
    // TODO: Track navigation analytics
    // analytics.track('navigation', { from: 'dashboard', to: screen });
  };

  return (
    <>
      {/* Civic Ribbon Navigation */}
      <CivicRibbon 
        currentScreen="dashboard" 
        onNavigate={handleNavigate} 
      />
      
      {/* Main Dashboard */}
      <DashboardScreen
        user={user}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
    </>
  );
}
