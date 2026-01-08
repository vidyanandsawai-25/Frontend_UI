"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/common/Water.Citizen/Button";
import { Card } from "@/components/common/Water.Citizen/Card";
import { Badge } from "@/components/common/Water.Citizen/Badge";
import { Input } from "@/components/common/Water.Citizen/Input";
import { Checkbox } from "@/components/common/Water.Citizen/Checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/common/Water.Citizen/Dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/common/Water.Citizen/Popover";
import {
  Avatar,
  AvatarFallback,
} from "@/components/common/Water.Citizen/Avatar";
import {
  Home,
  Droplets,
  FileText,
  CreditCard,
  Bell,
  User,
  LogOut,
  Search,
  MessageSquare,
  Plus,
  TrendingUp,
  TrendingDown,
  Activity,
  IndianRupee,
  CheckCircle,
  Clock,
  Download,
  Camera,
  X,
  ArrowRight,
  Phone,
  AlertCircle,
  MapPin,
  Building,
  Mail,
  Megaphone,
  Eye,
  Wallet,
  BookOpen,
  Receipt,
  Gauge,
  Calendar,
  Settings,
  CheckCircle2,
  Sparkles,
  Tag,
  Layers,
} from "lucide-react";
import { toast } from "sonner";

interface DashboardProps {
  user: any;
  onLogout: () => void;
  onNavigate: (screen: string) => void;
}

export function DashboardScreen({ user, onLogout, onNavigate }: DashboardProps) {
  // Property Selection State
  const [currentProperty, setCurrentProperty] = useState<string>(
    user?.selectedProperty || user?.propertyNumber || ''
  );
  
  // Debug logging
  useEffect(() => {
    console.log('DashboardScreen user object:', {
      user,
      allProperties: user?.allProperties,
      propertiesCount: user?.allProperties?.length
    });
  }, [user]);
  
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [showConnectionDetails, setShowConnectionDetails] = useState(false);
  const [selectedConnections, setSelectedConnections] = useState<string[]>([]);
  const [selectedConnection, setSelectedConnection] = useState<any>(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentType, setPaymentType] = useState<"pending" | "total" | "partial">("total");
  const [partialPaymentAmount, setPartialPaymentAmount] = useState("");
  const [selectedUsageConnection, setSelectedUsageConnection] = useState<string>("all");
  
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "bill",
      title: "Bill Due Soon",
      message: "Bill #BILL-2025-001 of ₹1,275 is due on Dec 30, 2025",
      time: "2 hours ago",
      read: false,
      action: "payBills",
      icon: CreditCard,
      color: "bg-red-100 text-red-600",
      borderColor: "border-red-200",
    },
    {
      id: 2,
      type: "reading",
      title: "Meter Reading Due",
      message: "Submit your meter reading for CON-2025-001 before Dec 28",
      time: "5 hours ago",
      read: false,
      action: "submitReading",
      icon: Camera,
      color: "bg-orange-100 text-orange-600",
      borderColor: "border-orange-200",
    },
    {
      id: 3,
      type: "grievance",
      title: "Grievance Update",
      message: "Your grievance GRV-2025-012 has been resolved",
      time: "1 day ago",
      read: false,
      action: "grievances",
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
      borderColor: "border-green-200",
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (notification: any) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notification.id ? { ...n, read: true } : n,
      ),
    );
    onNavigate(notification.action);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handlePropertySwitch = (propertyNumber: string) => {
    setCurrentProperty(propertyNumber);
    toast.success(`Switched to property ${propertyNumber}`);
  };

  const quickActions = [
    {
      label: "New Connection",
      icon: FileText,
      color: "from-blue-500 to-cyan-600",
      action: () => onNavigate("newConnection"),
    },
    {
      label: "Track Status",
      icon: Search,
      color: "from-purple-500 to-indigo-600",
      action: () => onNavigate("trackStatus"),
    },
    {
      label: "Raise Complaints",
      icon: MessageSquare,
      color: "from-orange-500 to-red-600",
      action: () => onNavigate("grievances"),
    },
  ];

  // Use currentProperty state instead of user property
  const selectedPropertyNumber = currentProperty || user?.propertyNumber || user?.selectedProperty;
  
  // Mock data - replace with actual API calls
  const allBills = [
    {
      propertyNumber: "A1-1",
      consumerNumber: "WC-2025-001",
      dueAmount: 1275,
      status: "Pending",
    },
    {
      propertyNumber: "A1-1",
      consumerNumber: "WC-2025-002",
      dueAmount: 982,
      status: "Pending",
    },
    {
      propertyNumber: "B2-5",
      consumerNumber: "WC-2025-003",
      dueAmount: 2772,
      status: "Pending",
    },
    {
      propertyNumber: "B2-5",
      consumerNumber: "WC-2025-004",
      dueAmount: 0,
      status: "Paid",
    },
    {
      propertyNumber: "B2-5",
      consumerNumber: "WC-2025-005",
      dueAmount: 1040,
      status: "Pending",
    },
    {
      propertyNumber: "C3-12",
      consumerNumber: "WC-2025-006",
      dueAmount: 866,
      status: "Pending",
    },
    {
      propertyNumber: "D1-8",
      consumerNumber: "WC-2025-007",
      dueAmount: 9702,
      status: "Pending",
    },
    {
      propertyNumber: "D1-8",
      consumerNumber: "WC-2025-008",
      dueAmount: 0,
      status: "Paid",
    },
  ];

  const allConnectionDetails = [
    // Property A1-1 connections
    {
      id: 'WC-2025-001',
      propertyId: 'A1-1',
      address: '123, MG Road, Zone A, Ward 5',
      type: 'Residential',
      size: '15mm',
      status: 'Active',
      activatedDate: 'Jan 15, 2024',
      meterNumber: 'MTR-45678',
      meterPhoto: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200&h=150&fit=crop',
      currentReading: 1245,
      lastReading: 1200,
      consumption: 45,
      avgConsumption: 42,
      billAmount: 1275,
      currentDemand: 1275,
      pendingDemand: 340,
      dueDate: 'Dec 30, 2025',
      tariff: '₹25/KL',
      lastPayment: 'Nov 28, 2025',
      healthScore: 95,
      alerts: ['Due in 2 days'],
      connectionPhoto: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=200&fit=crop',
      billingFrequency: 'niyamit',
      meterType: 'meter'
    },
    {
      id: 'WC-2025-002',
      propertyId: 'A1-1',
      address: '123, MG Road, Zone A, Ward 5 - Shop Area',
      type: 'Residential',
      size: '20mm',
      status: 'Active',
      activatedDate: 'Mar 20, 2024',
      meterNumber: 'MTR-78901',
      meterPhoto: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=150&fit=crop',
      currentReading: 890,
      lastReading: 856,
      consumption: 34,
      avgConsumption: 38,
      billAmount: 982,
      currentDemand: 982,
      pendingDemand: 0,
      dueDate: 'Jan 05, 2026',
      tariff: '₹25/KL',
      lastPayment: 'Oct 30, 2025',
      healthScore: 88,
      alerts: [],
      connectionPhoto: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&h=200&fit=crop',
      billingFrequency: 'niyamit',
      meterType: 'meter'
    },
    // Property B2-5 connections
    {
      id: 'WC-2025-003',
      propertyId: 'B2-5',
      address: '456, Park Street, Zone B, Ward 8',
      type: 'Commercial',
      size: '25mm',
      status: 'Active',
      activatedDate: 'Jun 10, 2024',
      meterNumber: 'MTR-23456',
      meterPhoto: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=200&h=150&fit=crop',
      currentReading: 2340,
      lastReading: 2280,
      consumption: 60,
      avgConsumption: 55,
      billAmount: 2772,
      currentDemand: 2772,
      pendingDemand: 720,
      dueDate: 'Dec 28, 2025',
      tariff: '₹40/KL',
      lastPayment: 'Nov 26, 2025',
      healthScore: 92,
      alerts: ['High Usage'],
      connectionPhoto: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop',
      billingFrequency: 'niyamit',
      meterType: 'meter'
    },
    {
      id: 'WC-2025-004',
      propertyId: 'B2-5',
      address: '456, Park Street, Zone B, Ward 8 - Unit 2',
      type: 'Commercial',
      size: '20mm',
      status: 'Active',
      activatedDate: 'Aug 05, 2024',
      meterNumber: 'N/A - Fixed Rate',
      meterPhoto: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=200&h=150&fit=crop',
      currentReading: 0,
      lastReading: 0,
      consumption: 0,
      avgConsumption: 0,
      billAmount: 0,
      currentDemand: 0,
      pendingDemand: 0,
      dueDate: 'Jan 10, 2026',
      tariff: '₹5000/Year',
      billingFrequency: 'vaarshik',
      meterType: 'non-meter',
      fixedRate: 5000,
      lastPayment: 'Nov 23, 2025',
      healthScore: 90,
      alerts: [],
      connectionPhoto: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop'
    },
    {
      id: 'WC-2025-005',
      propertyId: 'B2-5',
      address: '456, Park Street, Zone B, Ward 8 - Unit 3',
      type: 'Commercial',
      size: '15mm',
      status: 'Active',
      activatedDate: 'Sep 12, 2024',
      meterNumber: 'MTR-34567',
      meterPhoto: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200&h=150&fit=crop',
      currentReading: 650,
      lastReading: 620,
      consumption: 30,
      avgConsumption: 32,
      billAmount: 1040,
      currentDemand: 1040,
      pendingDemand: 140,
      dueDate: 'Dec 31, 2025',
      tariff: '₹30/KL',
      lastPayment: 'Nov 20, 2025',
      healthScore: 94,
      alerts: [],
      connectionPhoto: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=200&fit=crop',
      billingFrequency: 'niyamit',
      meterType: 'meter'
    },
    // Property C3-12 connection
    {
      id: 'WC-2025-006',
      propertyId: 'C3-12',
      address: '789, Lake View, Zone A, Ward 5',
      type: 'Residential',
      size: '15mm',
      status: 'Active',
      activatedDate: 'Feb 10, 2024',
      meterNumber: 'N/A - Fixed Rate',
      meterPhoto: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=150&fit=crop',
      currentReading: 0,
      lastReading: 0,
      consumption: 0,
      avgConsumption: 0,
      billAmount: 866,
      currentDemand: 866,
      pendingDemand: 0,
      dueDate: 'Jan 02, 2026',
      tariff: '₹1500/Year',
      lastPayment: 'Nov 28, 2025',
      healthScore: 96,
      alerts: [],
      connectionPhoto: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=300&h=200&fit=crop',
      billingFrequency: 'vaarshik',
      meterType: 'non-meter',
      fixedRate: 1500
    },
    // Property D1-8 connections
    {
      id: 'WC-2025-007',
      propertyId: 'D1-8',
      address: '321, Green Valley, Zone C, Ward 12 - Main Unit',
      type: 'Industrial',
      size: '40mm',
      status: 'Active',
      activatedDate: 'May 18, 2024',
      meterNumber: 'MTR-56789',
      meterPhoto: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=200&h=150&fit=crop',
      currentReading: 5640,
      lastReading: 5500,
      consumption: 140,
      avgConsumption: 135,
      billAmount: 9702,
      currentDemand: 9702,
      pendingDemand: 1200,
      dueDate: 'Dec 27, 2025',
      tariff: '₹60/KL',
      lastPayment: 'Nov 22, 2025',
      healthScore: 87,
      alerts: ['High Consumption'],
      connectionPhoto: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop',
      billingFrequency: 'niyamit',
      meterType: 'meter'
    },
    {
      id: 'WC-2025-008',
      propertyId: 'D1-8',
      address: '321, Green Valley, Zone C, Ward 12 - Secondary Unit',
      type: 'Industrial',
      size: '25mm',
      status: 'Active',
      activatedDate: 'Jul 22, 2024',
      meterNumber: 'MTR-67890',
      meterPhoto: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&h=150&fit=crop',
      currentReading: 3200,
      lastReading: 3100,
      consumption: 100,
      avgConsumption: 95,
      billAmount: 0,
      currentDemand: 0,
      pendingDemand: 0,
      dueDate: 'Jan 08, 2026',
      billingFrequency: 'niyamit',
      meterType: 'meter',
      tariff: '₹60/KL',
      lastPayment: 'Nov 28, 2025',
      healthScore: 93,
      alerts: [],
      connectionPhoto: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=200&fit=crop'
    }
  ];

  const userBills = allBills.filter(
    (bill) => bill.propertyNumber === selectedPropertyNumber,
  );
  const totalDue = userBills.reduce((sum, bill) => sum + bill.dueAmount, 0);
  const pendingBillsCount = userBills.filter(
    (bill) => bill.status === "Pending",
  ).length;

  const userConnections = allConnectionDetails.filter(
    (conn) => conn.propertyId === selectedPropertyNumber,
  );
  const totalConsumption = userConnections.reduce(
    (sum, conn) => sum + conn.consumption,
    0,
  );
  const activeConnectionsCount = userConnections.length;

  // Auto-select all connections with pending bills on component mount
  useEffect(() => {
    const connectionsWithBills = userConnections
      .filter(conn => conn.currentDemand > 0)
      .map(conn => conn.id);
    setSelectedConnections(connectionsWithBills);
  }, [selectedPropertyNumber]);

  // Checkbox handlers
  const handleConnectionCheck = (connectionId: string, checked: boolean) => {
    if (checked) {
      setSelectedConnections(prev => [...prev, connectionId]);
    } else {
      setSelectedConnections(prev => prev.filter(id => id !== connectionId));
    }
  };

  const handleSelectAllConnections = (checked: boolean) => {
    if (checked) {
      const unpaidConnectionIds = userConnections
        .filter(conn => conn.currentDemand > 0)
        .map(conn => conn.id);
      setSelectedConnections(unpaidConnectionIds);
    } else {
      setSelectedConnections([]);
    }
  };

  const handlePaySelected = () => {
    if (selectedConnections.length === 0) {
      toast.error("Please select at least one connection to pay");
      return;
    }

    setShowPaymentDialog(true);
  };

  const processPayment = () => {
    setPaymentProcessing(true);
    
    setTimeout(() => {
      const totalAmount = selectedConnections.reduce((sum, id) => {
        const conn = userConnections.find(c => c.id === id);
        return sum + (conn?.currentDemand || 0);
      }, 0);
      
      toast.success(`Payment of ₹${totalAmount.toLocaleString()} successful for ${selectedConnections.length} connection(s)!`);
      setSelectedConnections([]);
      setPaymentProcessing(false);
      setShowPaymentDialog(false);
    }, 2000);
  };

  const totalSelectedAmount = selectedConnections.reduce((sum, id) => {
    const conn = userConnections.find(c => c.id === id);
    return sum + (conn?.currentDemand || 0);
  }, 0);

  const recentActivities = [
    {
      id: 1,
      type: "payment",
      title: "Bill Payment",
      description: "Paid ₹982 for WC-2025-002",
      time: "2 hours ago",
      icon: CreditCard,
      color: "bg-green-100 text-green-600",
    },
    {
      id: 2,
      type: "connection",
      title: "Connection Active",
      description: "WC-2025-002 activated",
      time: "1 day ago",
      icon: CheckCircle,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 3,
      type: "bill",
      title: "New Bill Generated",
      description: "Bill #BILL-2025-001 - ₹1,275",
      time: "3 days ago",
      icon: FileText,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top Header with Notifications and User */}
      <div className="bg-gradient-to-r from-[#005AA7] via-[#0077B6] to-[#00C6FF] border-b border-blue-400/30 shadow-lg">
        <div className="px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 backdrop-blur-sm rounded-lg sm:rounded-xl flex items-center justify-center border border-white/30">
                <Droplets className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base lg:text-lg text-white font-semibold">
                  Panvel Municipal Corporation
                </h1>
                <p className="text-[10px] sm:text-xs text-white/90 hidden sm:block">
                  Water Tax
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 md:gap-4">
              {/* Notifications */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="relative h-8 w-8 sm:h-9 sm:w-9 p-0 hover:bg-white/20 text-white"
                  >
                    <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                    {unreadCount > 0 && (
                      <>
                        <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full animate-pulse"></span>
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] sm:text-[10px] rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold">
                          {unreadCount}
                        </span>
                      </>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[90vw] sm:w-96 p-0 mr-2 sm:mr-4"
                  align="end"
                >
                  <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
                    <div className="p-3 sm:p-4 border-b border-blue-200 bg-white/80 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm sm:text-base font-semibold text-gray-900 flex items-center gap-2">
                          <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                          Notifications
                        </h3>
                        {unreadCount > 0 && (
                          <Badge className="bg-red-500 text-white text-[10px] sm:text-xs">
                            {unreadCount} New
                          </Badge>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={markAllAsRead}
                          className="text-xs text-blue-600 hover:text-blue-700 h-auto p-0"
                        >
                          Mark all as read
                        </Button>
                      )}
                    </div>

                    <div className="max-h-[60vh] sm:max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center">
                          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-sm text-gray-500">No notifications</p>
                        </div>
                      ) : (
                        <div className="divide-y divide-blue-100">
                          {notifications.map((notification) => (
                            <motion.div
                              key={notification.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              className={`p-3 sm:p-4 hover:bg-white/60 transition-colors cursor-pointer group relative ${
                                !notification.read ? "bg-blue-50/50" : "bg-white/30"
                              }`}
                              onClick={() => handleNotificationClick(notification)}
                            >
                              {!notification.read && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600"></div>
                              )}
                              <div className="flex items-start gap-3 pl-2">
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${notification.color} flex items-center justify-center flex-shrink-0`}>
                                  <notification.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2 mb-1">
                                    <p className={`text-xs sm:text-sm ${!notification.read ? "font-semibold" : "font-medium"} text-gray-900`}>
                                      {notification.title}
                                    </p>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="opacity-0 group-hover:opacity-100 h-6 w-6 p-0 flex-shrink-0"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        deleteNotification(notification.id);
                                      }}
                                    >
                                      <X className="w-3 h-3 text-gray-400 hover:text-red-600" />
                                    </Button>
                                  </div>
                                  <p className="text-[10px] sm:text-xs text-gray-600 line-clamp-2 mb-1">
                                    {notification.message}
                                  </p>
                                  <div className="flex items-center justify-between">
                                    <p className="text-[9px] sm:text-[10px] text-gray-500 flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      {notification.time}
                                    </p>
                                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>

                    {notifications.length > 0 && (
                      <div className="p-3 border-t border-blue-200 bg-white/80 backdrop-blur-sm">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full text-xs sm:text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          View All Notifications
                        </Button>
                      </div>
                    )}
                  </div>
                </PopoverContent>
              </Popover>

              {/* User Profile */}
              <Popover>
                <PopoverTrigger asChild>
                  <div className="flex items-center gap-2 sm:gap-3 px-2 py-1.5 sm:px-3 sm:py-2 bg-white/20 backdrop-blur-sm rounded-lg cursor-pointer hover:bg-white/30 transition-colors border border-white/30">
                    <Avatar className="h-6 w-6 sm:h-8 sm:w-8">
                      <AvatarFallback className="bg-white text-blue-600 text-xs sm:text-sm font-semibold">
                        {user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block">
                      <p className="text-xs sm:text-sm text-white font-medium">
                        {user.name}
                      </p>
                      <p className="text-[10px] sm:text-xs text-white/80">
                        {user.mobile}
                      </p>
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-80 sm:w-96 p-0 mr-2 sm:mr-4" 
                  align="end"
                >
                  <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
                    <div className="p-4 max-h-[60vh] overflow-y-auto">
                      <div className="mb-3">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">User Profile Information</h4>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Ward No.</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">5</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                            <Building className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Property No.</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">{user.propertyNumber || 'N/A'}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow col-span-1">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Name</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">{user.name}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow col-span-1">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Address</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">Ward 5, Zone A</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Mobile</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">{user.mobile}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 p-2 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow transition-shadow">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                            <Mail className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-gray-500">Email</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">user@example.com</p>
                          </div>
                        </div>
                      </div>
                      
                      {user?.allProperties && user.allProperties.length > 1 && (
                        <>
                          <div className="mt-4 mb-3">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Switch Property</h4>
                          </div>
                          <div className="space-y-2">
                            {user.allProperties.map((property: any) => (
                              <button
                                key={property.propertyNumber}
                                onClick={() => handlePropertySwitch(property.propertyNumber)}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                                  currentProperty === property.propertyNumber
                                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-500 text-white shadow-md'
                                    : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                                }`}
                              >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                  currentProperty === property.propertyNumber
                                    ? 'bg-white/20'
                                    : 'bg-blue-100'
                                }`}>
                                  <Building className={`w-5 h-5 ${
                                    currentProperty === property.propertyNumber
                                      ? 'text-white'
                                      : 'text-blue-600'
                                  }`} />
                                </div>
                                <div className="flex-1 text-left">
                                  <p className={`text-sm font-bold ${
                                    currentProperty === property.propertyNumber
                                      ? 'text-white'
                                      : 'text-gray-900'
                                  }`}>
                                    {property.propertyNumber}
                                  </p>
                                  <p className={`text-xs ${
                                    currentProperty === property.propertyNumber
                                      ? 'text-white/80'
                                      : 'text-gray-600'
                                  } line-clamp-1`}>
                                    {property.address}
                                  </p>
                                </div>
                                <Badge className={`${
                                  currentProperty === property.propertyNumber
                                    ? 'bg-white/20 text-white border-white/30'
                                    : 'bg-blue-100 text-blue-700 border-blue-200'
                                }`}>
                                  {property.connectionCount}
                                </Badge>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLogoutConfirmation(true)}
                className="text-white hover:text-red-100 hover:bg-red-500/20 h-8 sm:h-9 px-2 sm:px-3"
              >
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Optimized for no scrolling */}
      <div className="flex-1 overflow-auto">
        <div className="p-2 sm:p-3 space-y-2">
      {/* News and Schemes Marquee - Compact */}
      <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 rounded-lg shadow border border-teal-300 overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <Megaphone className="w-3.5 h-3.5 text-teal-600" />
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center gap-6 animate-marquee whitespace-nowrap">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <Droplets className="w-3 h-3 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">
                  🎉 Free Meter Installation - Starting January 2026
                </span>
                <Badge className="bg-blue-500 text-white border-0 text-xs">New</Badge>
              </div>
              
              <span className="text-white/50">•</span>
              
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">
                  💧 Rainwater Harvesting - Subsidy up to ₹10,000
                </span>
                <Badge className="bg-green-500 text-white border-0 text-xs">New</Badge>
              </div>
              
              <span className="text-white/50">•</span>
              
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-3 h-3 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">
                  💳 Digital Payments Bonus - Cashback on online bills
                </span>
                <Badge className="bg-indigo-500 text-white border-0 text-xs">New</Badge>
              </div>
              
              <span className="text-white/50">•</span>
              
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <Home className="w-3 h-3 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">
                  🏠 Low-Income Housing - 50% connection fee waiver
                </span>
                <Badge className="bg-pink-500 text-white border-0 text-xs">New</Badge>
              </div>
              
              {/* Duplicate for continuous scroll */}
              <span className="text-white/50">•</span>
              
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <Droplets className="w-3 h-3 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">
                  🎉 Free Meter Installation - Starting January 2026
                </span>
                <Badge className="bg-blue-500 text-white border-0 text-xs">New</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property Switcher & Quick Actions Row - Only show if user has multiple properties */}
      {user?.allProperties && user.allProperties.length > 1 && (
        <div className="flex flex-col lg:flex-row gap-2 sm:gap-3 items-stretch">
          {/* Property Cards - No wrapper, direct display */}
          <div className="flex gap-2 flex-1 overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
            {user.allProperties.map((property: any) => (
              <div
                key={property.propertyNumber}
                onClick={() => handlePropertySwitch(property.propertyNumber)}
                className={`cursor-pointer transition-all duration-300 border-2 p-2 sm:p-3 hover:shadow-lg flex-shrink-0 min-w-[160px] sm:min-w-[200px] max-w-[180px] sm:max-w-[220px] rounded-2xl ${
                  currentProperty === property.propertyNumber
                    ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-300 shadow-md'
                    : 'bg-white border-gray-200 hover:border-blue-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    currentProperty === property.propertyNumber
                      ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      : 'bg-gray-100'
                  }`}>
                    <Home className={`w-4 h-4 ${
                      currentProperty === property.propertyNumber
                        ? 'text-white'
                        : 'text-gray-500'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <p className={`text-sm font-bold ${
                        currentProperty === property.propertyNumber
                          ? 'text-blue-600'
                          : 'text-gray-700'
                      }`}>
                        {property.propertyNumber}
                      </p>
                      {currentProperty === property.propertyNumber && (
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex items-start gap-1 mb-0.5">
                      <MapPin className={`w-2.5 h-2.5 flex-shrink-0 mt-0.5 ${
                        currentProperty === property.propertyNumber
                          ? 'text-gray-500'
                          : 'text-gray-400'
                      }`} />
                      <p className={`text-[10px] line-clamp-1 ${
                        currentProperty === property.propertyNumber
                          ? 'text-gray-600'
                          : 'text-gray-500'
                      }`}>
                        {property.address}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Droplets className={`w-2.5 h-2.5 ${
                        currentProperty === property.propertyNumber
                          ? 'text-blue-500'
                          : 'text-gray-400'
                      }`} />
                      <p className={`text-[10px] font-medium ${
                        currentProperty === property.propertyNumber
                          ? 'text-gray-700'
                          : 'text-gray-500'
                      }`}>
                        {property.connectionCount} {property.connectionCount === 1 ? 'Connection' : 'Connections'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap gap-1.5 sm:gap-2 items-center">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                <Button
                  className={`px-2 sm:px-3 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-gradient-to-r ${action.color} border-0 shadow-lg hover:shadow-xl text-white transition-all relative overflow-hidden group h-auto whitespace-nowrap text-center w-full sm:w-auto`}
                  onClick={action.action}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="flex flex-col items-center gap-0.5 sm:gap-1 relative z-10">
                    <action.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] sm:text-[10px] font-medium leading-tight">
                      {action.label}
                    </span>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Property Selector */}
      

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
        <StatsCard
          title="Active Connections"
          value={activeConnectionsCount.toString()}
          change={activeConnectionsCount > 1 ? "Multiple properties" : "Single property"}
          icon={Droplets}
          color="from-blue-500 to-cyan-500"
          trend="up"
        />
        <StatsCard
          title="Total Due"
          value={`₹${totalDue.toLocaleString()}`}
          change={`${pendingBillsCount} pending ${pendingBillsCount === 1 ? "bill" : "bills"}`}
          icon={IndianRupee}
          color="from-orange-500 to-red-500"
          trend="neutral"
        />
        <StatsCard
          title="Water Consumed"
          value={`${totalConsumption} KL`}
          change="Current month total"
          icon={Activity}
          color="from-teal-500 to-emerald-500"
          trend="neutral"
        />
        <StatsCard
          title="Open Grievances"
          value="1"
          change="Response pending"
          icon={MessageSquare}
          color="from-purple-500 to-pink-500"
          trend="neutral"
          onClick={() => onNavigate("grievances")}
        />
      </div>

      {/* My Connections and Water Usage/Activity Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        {/* My Connections Card */}
        <Card className="p-3 sm:p-4 md:p-5 shadow-lg border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50">
          {/* Header with Checkbox */}
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md">
              <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-base md:text-lg text-gray-900 font-bold">My Connections</h3>
              <p className="text-xs text-gray-600 truncate">Property {selectedPropertyNumber}</p>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Checkbox 
                id="select-all"
                checked={selectedConnections.length > 0 && selectedConnections.length === userConnections.filter(c => c.currentDemand > 0).length}
                onCheckedChange={handleSelectAllConnections}
              />
              <label htmlFor="select-all" className="text-sm text-gray-700 cursor-pointer font-medium">
                Select All
              </label>
            </div>
          </div>

          {/* Selected Amount Card */}
          {selectedConnections.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-2"
            >
              <Card className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-90">{selectedConnections.length} connection(s) selected</p>
                    <p className="text-xl font-bold">₹{totalSelectedAmount.toLocaleString()}</p>
                  </div>
                  <Button
                    onClick={handlePaySelected}
                    disabled={paymentProcessing}
                    className="bg-white text-green-600 hover:bg-gray-100 h-8 text-xs px-3"
                  >
                    <CreditCard className="w-3 h-3 mr-1" />
                    Pay Now
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Connections List */}
          <div className="space-y-2 sm:space-y-3 max-h-[400px] sm:max-h-[500px] lg:max-h-[600px] overflow-y-auto pr-1 sm:pr-2">
            {userConnections.map((conn, index) => (
              <ConnectionCard
                key={conn.id}
                conn={conn}
                index={index}
                selectedConnections={selectedConnections}
                handleConnectionCheck={handleConnectionCheck}
                setSelectedConnection={setSelectedConnection}
              />
            ))}
          </div>
        </Card>

        {/* Right Side - 50% with 2 cards stacked */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {/* Water Usage Stats */}
          <Card className="p-3 sm:p-4 md:p-5 shadow-lg border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base md:text-lg text-gray-900 font-bold">Water Usage Stats</h3>
                  <p className="text-[10px] sm:text-xs text-gray-600">Monthly Overview</p>
                </div>
              </div>
              
              {/* Connection Filter */}
              <select 
                value={selectedUsageConnection} 
                onChange={(e) => setSelectedUsageConnection(e.target.value)}
                className="w-full sm:w-[140px] h-8 sm:h-9 text-xs sm:text-sm bg-white border border-blue-200 rounded-md px-2"
              >
                <option value="all">All Connections</option>
                {userConnections.map((conn) => (
                  <option key={conn.id} value={conn.id}>
                    {conn.id}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="bg-white rounded-lg sm:rounded-xl p-2 sm:p-3 border-2 border-blue-100 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Droplets className="w-4 h-4 text-blue-600" />
                  <p className="text-xs text-gray-600">This Month</p>
                </div>
                <p className="text-xl font-bold text-blue-600">
                  {selectedUsageConnection === "all" 
                    ? userConnections.reduce((sum, conn) => sum + (conn.consumption || 0), 0)
                    : userConnections.find(conn => conn.id === selectedUsageConnection)?.consumption || 0
                  } KL
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="w-3 h-3 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">12% less</span>
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 border-2 border-blue-100 shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <IndianRupee className="w-4 h-4 text-orange-600" />
                  <p className="text-xs text-gray-600">Total Bill</p>
                </div>
                <p className="text-xl font-bold text-orange-600">
                  ₹{(selectedUsageConnection === "all" 
                    ? userConnections.reduce((sum, conn) => sum + (conn.billAmount || 0), 0)
                    : userConnections.find(conn => conn.id === selectedUsageConnection)?.billAmount || 0
                  ).toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <Calendar className="w-3 h-3 text-gray-500" />
                  <span className="text-xs text-gray-600">Due Soon</span>
                </div>
              </div>
            </div>

            {/* Monthly Trend Chart */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-700">Last 6 Months Consumption</p>
              <div className="space-y-2">
                {[
                  { month: 'Aug', usage: 45, color: 'from-blue-400 to-blue-500' },
                  { month: 'Sep', usage: 52, color: 'from-cyan-400 to-cyan-500' },
                  { month: 'Oct', usage: 48, color: 'from-blue-400 to-blue-500' },
                  { month: 'Nov', usage: 41, color: 'from-teal-400 to-teal-500' },
                  { month: 'Dec', usage: 38, color: 'from-green-400 to-green-500' },
                  { month: 'Jan', usage: selectedUsageConnection === "all" 
                    ? userConnections.reduce((sum, conn) => sum + (conn.consumption || 0), 0)
                    : userConnections.find(conn => conn.id === selectedUsageConnection)?.consumption || 0
                  , color: 'from-emerald-400 to-emerald-500' },
                ].map((data, index) => (
                  <motion.div
                    key={data.month}
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-xs text-gray-600 w-8 font-medium">{data.month}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${data.usage}%` }}
                        transition={{ delay: index * 0.1 + 0.2, duration: 0.6, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${data.color} rounded-full flex items-center justify-end pr-2`}
                      >
                        <span className="text-xs text-white font-semibold">{data.usage} KL</span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-3 sm:p-4 md:p-5 shadow-lg border-2 border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg text-gray-900 font-bold">Recent Activity</h3>
                  <p className="text-xs text-gray-600">Latest Updates</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-100"
              >
                View All
              </Button>
            </div>

            <div className="space-y-2 sm:space-y-3">
              {/* Bill Payment Activity */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-lg sm:rounded-xl p-2 sm:p-3 border-2 border-green-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900">Bill Payment</p>
                    <p className="text-xs text-gray-600 truncate">Paid ₹982 for WC-2025-002</p>
                    <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              </motion.div>

              {/* Connection Active Activity */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-3 border-2 border-blue-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900">Connection Active</p>
                    <p className="text-xs text-gray-600 truncate">WC-2025-002 activated</p>
                    <p className="text-xs text-gray-500 mt-1">1 day ago</p>
                  </div>
                </div>
              </motion.div>

              {/* New Bill Generated Activity */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl p-3 border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900">New Bill Generated</p>
                    <p className="text-xs text-gray-600 truncate">Bill #BILL-2025-001 - ₹1,275</p>
                    <p className="text-xs text-gray-500 mt-1">3 days ago</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Card>
        </div>
      </div>
    </div>
    </div>
      
    {/* Logout Confirmation Dialog */}
    <Dialog open={showLogoutConfirmation} onOpenChange={setShowLogoutConfirmation}>
      <DialogContent className="max-w-[95vw] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                <LogOut className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              Confirm Logout
            </DialogTitle>
            <DialogDescription className="text-sm">
              Are you sure you want to logout from the Citizen Portal?
            </DialogDescription>
          </DialogHeader>

          <div className="py-3 sm:py-4">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-lg p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-gray-700">
                  <p className="mb-2">You will be logged out of your account and redirected to the login page.</p>
                  <p>Any unsaved changes will be lost.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setShowLogoutConfirmation(false)}
              className="flex-1 text-sm"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowLogoutConfirmation(false);
                onLogout();
              }}
              className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white text-sm"
            >
              <LogOut className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Yes, Logout
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    {/* Payment Confirmation Dialog */}
    <Dialog open={showPaymentDialog} onOpenChange={(open) => {
      setShowPaymentDialog(open);
      if (!open) {
        setPartialPaymentAmount("");
        setPaymentType("total");
      }
    }}>
      <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Wallet className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-bold">Payment Summary</h3>
              <p className="text-xs sm:text-sm text-gray-600 font-normal">{selectedConnections.length} connection(s) selected</p>
            </div>
          </DialogTitle>
          <DialogDescription className="sr-only">
            Review and select payment option for your water bill
          </DialogDescription>
        </DialogHeader>

        {(() => {
          const selectedConns = selectedConnections.map(id => 
            userConnections.find(c => c.id === id)
          ).filter(Boolean);
          
          // Calculate totals
          const currentCharges = selectedConns.reduce((sum, conn) => 
            sum + (conn.consumption * 12), 0);
          const previousDue = selectedConns.reduce((sum, conn) => 
            sum + (conn.pendingDemand || 0), 0);
          const interest = selectedConns.reduce((sum, conn) => 
            sum + ((conn.currentDemand || 0) * 0.02), 0);
          const discount = selectedConns.reduce((sum, conn) => 
            sum + ((conn.currentDemand || 0) * 0.05), 0);
          const totalPayable = totalSelectedAmount;
          
          return (
            <div className="space-y-3 sm:space-y-4 py-3 sm:py-4">
              {/* Bill Breakdown */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 sm:p-4 border border-blue-200">
                <h4 className="font-semibold text-sm sm:text-base text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                  Bill Breakdown
                </h4>
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700">Current Charges</span>
                    <span className="font-semibold text-gray-900 text-xs sm:text-sm">
                      {selectedConns.reduce((sum, c) => sum + c.consumption, 0)} U × ₹12.00 = ₹{currentCharges.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700">Previous Due</span>
                    <span className="font-semibold text-red-600">₹{previousDue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700">Interest</span>
                    <span className="font-semibold text-red-600">+₹{interest.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700">Discount</span>
                    <span className="font-semibold text-green-600">-₹{discount.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-gray-300 my-1.5 sm:my-2"></div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm sm:text-base text-gray-900">Total Payable</span>
                    <span className="text-lg sm:text-xl font-bold text-gray-900">₹{totalPayable.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Payment Type Selection */}
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-t-lg flex items-center gap-2">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                  <h4 className="font-semibold text-sm sm:text-base">Payment Type</h4>
                </div>
                
                <div>
                  {/* Three Radio Buttons in Single Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                    {/* Pending Only */}
                    <label className="flex flex-col items-center justify-center p-2 sm:p-3 border hover:bg-gray-50 cursor-pointer rounded-lg">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                        <input 
                          type="radio" 
                          name="paymentType" 
                          value="pending" 
                          checked={paymentType === "pending"}
                          onChange={(e) => setPaymentType(e.target.value as any)}
                          className="w-3 h-3 sm:w-4 sm:h-4"
                        />
                        <span className="cursor-pointer font-medium text-gray-900 text-xs sm:text-sm">
                          Pending Only
                        </span>
                      </div>
                      <span className="text-red-600 font-semibold text-xs sm:text-sm">
                        ₹{(previousDue + interest).toFixed(2)}
                      </span>
                    </label>

                    {/* Total Amount */}
                    <label className="flex flex-col items-center justify-center p-2 sm:p-3 border hover:bg-gray-50 cursor-pointer rounded-lg">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                        <input 
                          type="radio" 
                          name="paymentType" 
                          value="total" 
                          checked={paymentType === "total"}
                          onChange={(e) => setPaymentType(e.target.value as any)}
                          className="w-3 h-3 sm:w-4 sm:h-4"
                        />
                        <span className="cursor-pointer font-medium text-gray-900 text-xs sm:text-sm">
                          Total Amount
                        </span>
                      </div>
                      <span className="text-green-600 font-semibold text-xs sm:text-sm">
                        ₹{totalPayable.toLocaleString()}
                      </span>
                    </label>

                    {/* Partial Payment */}
                    <label className="flex flex-col items-center justify-center p-2 sm:p-3 border hover:bg-gray-50 cursor-pointer rounded-lg">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                        <input 
                          type="radio" 
                          name="paymentType" 
                          value="partial" 
                          checked={paymentType === "partial"}
                          onChange={(e) => setPaymentType(e.target.value as any)}
                          className="w-3 h-3 sm:w-4 sm:h-4"
                        />
                        <span className="cursor-pointer font-medium text-gray-900 text-xs sm:text-sm">
                          Partial Payment
                        </span>
                      </div>
                    </label>
                  </div>
                  
                  {/* Partial Payment Input - Shows below when selected */}
                  {paymentType === "partial" && (
                    <div className="px-3 sm:px-4 py-2 sm:py-3 border rounded-lg bg-gray-50 mt-2 sm:mt-3">
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={partialPaymentAmount}
                        onChange={(e) => setPartialPaymentAmount(e.target.value)}
                        className="bg-white text-sm"
                        min="1"
                        max={totalPayable}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Pay Now Button */}
              <div className="space-y-2">
                {paymentProcessing ? (
                  <div className="flex items-center justify-center gap-2 text-blue-600 py-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full"
                    />
                    <span className="font-medium text-sm">Processing payment...</span>
                  </div>
                ) : (
                  <Button
                    onClick={() => {
                      let amount = 0;
                      let message = "";
                      
                      if (paymentType === "pending") {
                        amount = previousDue + interest;
                        message = `Processing Pending Payment of ₹${amount.toFixed(2)}`;
                      } else if (paymentType === "total") {
                        amount = totalPayable;
                        message = `Processing Total Payment of ₹${amount.toLocaleString()}`;
                      } else if (paymentType === "partial") {
                        amount = parseFloat(partialPaymentAmount);
                        if (!partialPaymentAmount || amount <= 0) {
                          toast.error("Please enter a valid amount");
                          return;
                        }
                        if (amount > totalPayable) {
                          toast.error(`Amount cannot exceed ₹${totalPayable.toLocaleString()}`);
                          return;
                        }
                        message = `Processing Partial Payment of ₹${amount.toLocaleString()}`;
                      }
                      
                      toast.success(message);
                      setShowPaymentDialog(false);
                      setPartialPaymentAmount("");
                      setPaymentType("total");
                      processPayment();
                    }}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-4 sm:py-6 text-base sm:text-lg font-semibold"
                    disabled={paymentProcessing}
                  >
                    <Wallet className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Pay Now ₹
                    {paymentType === "pending" 
                      ? (previousDue + interest).toFixed(2)
                      : paymentType === "total"
                      ? totalPayable.toLocaleString()
                      : partialPaymentAmount || "0.00"
                    }
                  </Button>
                )}
              </div>
            </div>
          );
        })()}
      </DialogContent>
    </Dialog>

    {/* Connection Details Modal - All in One View */}
    {selectedConnection && (
      <Dialog open={showConnectionDetails} onOpenChange={() => setSelectedConnection(null)}>
        <DialogContent className="max-w-[95vw] sm:max-w-4xl md:max-w-6xl max-h-[95vh] overflow-y-auto bg-gradient-to-br from-blue-50 to-cyan-50">
          <DialogHeader className="pb-2 sm:pb-3 border-b-2 border-cyan-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-base sm:text-xl font-bold">
                    {selectedConnection.id}
                  </DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    Property: {selectedConnection.propertyId}
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1">
                  {selectedConnection.type}
                </Badge>
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1">
                  {selectedConnection.status}
                </Badge>
              </div>
            </div>
          </DialogHeader>

          {/* All Content in Single Scrollable View */}
          <div className="space-y-3 sm:space-y-4 py-3 sm:py-4">
            {/* Consumer & Connection Information Section */}
            <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-lg sm:rounded-xl p-3 sm:p-4 border-2 border-cyan-200 shadow-md">
              <h3 className="text-sm sm:text-base mb-2 sm:mb-3 flex items-center gap-2 font-bold">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600" />
                Consumer & Connection Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <Card className="p-2 sm:p-3 bg-white/80">
                  <h4 className="text-xs sm:text-sm mb-2 font-bold">Property Details</h4>
                  <div className="space-y-1.5 sm:space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Consumer No:</span>
                      <span className="font-medium">{selectedConnection.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Property ID:</span>
                      <span className="font-medium">{selectedConnection.propertyId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <Badge className="text-[10px] sm:text-xs">{selectedConnection.type}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <Badge className="bg-green-500 text-[10px] sm:text-xs">{selectedConnection.status}</Badge>
                    </div>
                    {selectedConnection.activatedDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Activated:</span>
                        <span className="font-medium">{selectedConnection.activatedDate}</span>
                      </div>
                    )}
                  </div>
                </Card>
                
                <Card className="p-2 sm:p-3 bg-white/80">
                  <h4 className="text-xs sm:text-sm mb-2 font-bold">Connection Info</h4>
                  <div className="space-y-1.5 sm:space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tap Size:</span>
                      <span className="font-medium">{selectedConnection.size}</span>
                    </div>
                    {selectedConnection.tariff && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tariff:</span>
                        <span className="font-medium">{selectedConnection.tariff}</span>
                      </div>
                    )}
                    {selectedConnection.billingFrequency && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Billing:</span>
                        <Badge className="text-xs">
                          {selectedConnection.billingFrequency === 'niyamit' ? 'Quarterly' : 'Yearly'}
                        </Badge>
                      </div>
                    )}
                    {selectedConnection.meterType && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Meter Type:</span>
                        <Badge className="text-xs">
                          {selectedConnection.meterType === 'meter' ? 'Metered' : 'Non-Meter'}
                        </Badge>
                      </div>
                    )}
                    {selectedConnection.lastPayment && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Payment:</span>
                        <span className="font-medium">{selectedConnection.lastPayment}</span>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
              <Card className="p-3 bg-white/80 mt-3">
                <h4 className="text-sm mb-2 flex items-center gap-2 font-bold">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Address
                </h4>
                <p className="text-xs text-gray-700">{selectedConnection.address}</p>
              </Card>
            </div>
            
            {/* Current Bill Section */}
            <div className="bg-white rounded-xl p-4 border-2 border-orange-200 shadow-md">
              <h3 className="text-base mb-3 flex items-center gap-2 font-bold">
                <Receipt className="w-5 h-5 text-orange-600" />
                Current Bill Summary
              </h3>
              <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2 border-b border-orange-200">
                    <span className="text-gray-600 text-sm">Amount Due:</span>
                    <span className="text-2xl font-bold text-orange-600">₹{(selectedConnection.billAmount || selectedConnection.currentDemand).toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Due Date:</span>
                      <span className="font-medium">{selectedConnection.dueDate}</span>
                    </div>
                    {selectedConnection.lastPayment && (
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Last Payment:</span>
                        <span className="font-medium">{selectedConnection.lastPayment}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
            
            {/* Meter Information Section */}
            <div className="bg-white rounded-xl p-4 border-2 border-purple-200 shadow-md">
              <h3 className="text-base mb-3 flex items-center gap-2 font-bold">
                <Gauge className="w-5 h-5 text-purple-600" />
                Meter Information
              </h3>
              {selectedConnection.meterType === 'meter' ? (
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50">
                    <h4 className="text-sm mb-3 font-bold">Meter Readings</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Meter Number:</span>
                        <span className="font-medium">{selectedConnection.meterNumber}</span>
                      </div>
                      {selectedConnection.currentReading !== undefined && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Current Reading:</span>
                            <span className="font-medium">{selectedConnection.currentReading} KL</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Last Reading:</span>
                            <span className="font-medium">{selectedConnection.lastReading} KL</span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Consumption:</span>
                        <span className="font-medium text-blue-600">{selectedConnection.consumption} KL</span>
                      </div>
                      {selectedConnection.avgConsumption !== undefined && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Avg Consumption:</span>
                          <span className="font-medium">{selectedConnection.avgConsumption} KL</span>
                        </div>
                      )}
                    </div>
                  </Card>
                  {selectedConnection.meterPhoto && (
                    <Card className="p-3 bg-white">
                      <h4 className="text-sm mb-2 font-bold">Meter Photo</h4>
                      <div className="relative rounded-lg overflow-hidden border-2 border-purple-300">
                        <img
                          src={selectedConnection.meterPhoto}
                          alt="Meter"
                          className="w-full h-48 object-cover"
                        />
                        <Badge className="absolute bottom-2 right-2 bg-white/90 text-gray-900 text-xs">
                          <Camera className="w-3 h-3 mr-1" />
                          Latest
                        </Badge>
                      </div>
                    </Card>
                  )}
                </div>
              ) : (
                <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50">
                  <h4 className="text-sm mb-2 font-bold">Non-Metered Connection</h4>
                  <p className="text-sm text-gray-600 mb-2">This is a fixed-rate connection.</p>
                  {selectedConnection.fixedRate && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Fixed Rate:</span>
                      <span className="text-xl font-bold text-purple-600">₹{selectedConnection.fixedRate.toLocaleString()}</span>
                    </div>
                  )}
                </Card>
              )}
            </div>
            
            {/* Property Photo Section */}
            {selectedConnection.connectionPhoto && (
              <div className="bg-white rounded-xl p-4 border-2 border-indigo-200 shadow-md">
                <h3 className="text-base mb-3 flex items-center gap-2 font-bold">
                  <Camera className="w-5 h-5 text-indigo-600" />
                  Property Photo
                </h3>
                <div className="relative rounded-lg overflow-hidden border-2 border-indigo-300">
                  <img
                    src={selectedConnection.connectionPhoto}
                    alt="Connection"
                    className="w-full h-64 object-cover"
                  />
                  <Badge className="absolute bottom-2 right-2 bg-white/90 text-gray-900">
                    <Home className="w-3 h-3 mr-1" />
                    Connection Photo
                  </Badge>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    )}
    </div>
  );
}

// Stats Card Component
function StatsCard({ title, value, change, icon: Icon, color, trend, onClick }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="p-3 sm:p-4 lg:p-5 shadow-lg border bg-white relative overflow-hidden">
        <div
          className={`absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`}
        ></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="flex items-baseline gap-1.5 sm:gap-2 min-w-0 flex-1">
                <h3 className="text-sm sm:text-base text-gray-600 whitespace-nowrap">
                  {title}:
                </h3>
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-900 font-bold truncate">
                  {value}
                </p>
              </div>
            </div>
            {trend === "up" && (
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
            )}
            {trend === "down" && (
              <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 flex-shrink-0" />
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// Connection Card Component - Compact & Responsive
function ConnectionCard({ conn, index, isSelected, onCheck, onViewDetails }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg p-2 sm:p-3 border border-blue-100 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-2">
        {conn.currentDemand > 0 && (
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => onCheck(conn.id, checked)}
            className="mt-0.5"
          />
        )}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1.5 gap-1">
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">{conn.id}</h4>
              <Badge className="bg-green-500 text-white text-[10px] border-0 px-1.5 py-0">
                {conn.status}
              </Badge>
            </div>
            <Badge className="bg-purple-100 text-purple-700 text-[10px] px-1.5 py-0 w-fit">
              {conn.type}
            </Badge>
          </div>

          {/* Demand Info */}
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
            <div className="bg-red-50 rounded p-1.5 sm:p-2 border border-red-100">
              <p className="text-[10px] text-red-600 font-medium">Pending</p>
              <p className="text-xs sm:text-sm font-bold text-red-700 truncate">₹{conn.pendingDemand}</p>
            </div>
            <div className="bg-orange-50 rounded p-1.5 sm:p-2 border border-orange-100">
              <p className="text-[10px] text-orange-600 font-medium">Current</p>
              <p className="text-xs sm:text-sm font-bold text-orange-700 truncate">₹{conn.currentDemand.toLocaleString()}</p>
            </div>
          </div>

          {/* Meter Info */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[10px] sm:text-xs text-gray-600 mb-1 sm:mb-1.5">
            <div className="flex items-center gap-1">
              <Gauge className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              <span className="truncate">Meter: {conn.meterNumber}</span>
            </div>
            {conn.consumption > 0 && (
              <div className="flex items-center gap-1">
                <Droplets className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span>{conn.consumption} KL</span>
              </div>
            )}
          </div>

          {/* Due Date */}
          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-600 mb-1.5 sm:mb-2">
            <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>Due: {conn.dueDate}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-1.5 sm:gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 h-7 sm:h-8 text-[10px] sm:text-xs hover:bg-blue-50"
              onClick={onViewDetails}
            >
              <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
              <span className="hidden sm:inline">View Details</span>
              <span className="sm:hidden">Details</span>
            </Button>
            {conn.currentDemand > 0 && (
              <Button
                size="sm"
                className="flex-1 h-7 sm:h-8 text-[10px] sm:text-xs bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                <Wallet className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-0.5 sm:mr-1" />
                Pay
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
