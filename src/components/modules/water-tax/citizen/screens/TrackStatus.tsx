"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Card,
  Input,
  Button,
} from "@/components/common/Water.Citizen";
import {
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Calendar,
  User,
  MessageSquare,
  AlertCircle,
  X,
} from "lucide-react";

interface TrackStatusProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialId?: string;
  grievances?: any[];
}

export function TrackStatus({
  open,
  onOpenChange,
  initialId = "",
  grievances = [],
}: TrackStatusProps) {
  const [trackingId, setTrackingId] = useState(initialId);
  const [grievance, setGrievance] = useState<any>(null);

  useEffect(() => {
    if (initialId) {
      setTrackingId(initialId);
      handleTrack(initialId);
    }
  }, [initialId]);

  const handleTrack = (id?: string) => {
    const searchId = id || trackingId;
    const found = grievances.find((g) => g.id === searchId);
    setGrievance(found || null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Open":
        return <Clock className="w-5 h-5 text-blue-500" />;
      case "In Progress":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case "Resolved":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "Rejected":
        return <XCircle className="w-5 h-5 text-gray-500" />;
      default:
        return <MessageSquare className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-blue-500";
      case "In Progress":
        return "bg-yellow-500";
      case "Resolved":
        return "bg-green-500";
      case "Rejected":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl mx-4 max-h-[90vh] overflow-hidden"
      >
        <Card className="bg-white shadow-2xl border-0">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Track Grievance Status
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Enter grievance ID to track its progress
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Search Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Enter Grievance ID (e.g., GRV-2026-023)"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
              <Button
                onClick={() => handleTrack()}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 h-11 px-6"
              >
                Track
              </Button>
            </div>
          </div>

          {/* Results Section */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {!grievance && trackingId && (
              <div className="text-center py-12">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No grievance found
                </h3>
                <p className="text-gray-600">
                  Please check the grievance ID and try again
                </p>
              </div>
            )}

            {!grievance && !trackingId && (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Enter Grievance ID
                </h3>
                <p className="text-gray-600">
                  Search by your grievance ID to track its status
                </p>
              </div>
            )}

            {grievance && (
              <div className="space-y-6">
                {/* Grievance Header */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    {getStatusIcon(grievance.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-gray-900">
                        {grievance.id}
                      </h3>
                      <span
                        className={`${getStatusColor(grievance.status)} text-white border-0 px-2 py-1 text-xs rounded-md inline-block`}
                      >
                        {grievance.status}
                      </span>
                    </div>
                    <p className="text-gray-700 font-medium">
                      {grievance.subject}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {grievance.category}
                    </p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 mb-1">Connection ID</p>
                    <p className="text-sm font-semibold text-blue-700">
                      {grievance.connectionId}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 mb-1">
                      Connection Type
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {grievance.connectionType} - {grievance.connectionCategory}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 mb-1">Submitted Date</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {grievance.submittedDate}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 mb-1">Last Update</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {grievance.lastUpdate}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 col-span-2">
                    <p className="text-xs text-gray-600 mb-1">Assigned To</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {grievance.assignedTo}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-gray-900 mb-2">
                    Description
                  </p>
                  <p className="text-sm text-gray-700">
                    {grievance.description}
                  </p>
                </div>

                {/* Timeline */}
                {grievance.updates && grievance.updates.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">
                      Status Timeline
                    </h4>
                    <div className="space-y-4">
                      {grievance.updates.map((update: any, index: number) => (
                        <div key={index} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                              {index === 0 ? (
                                <CheckCircle className="w-4 h-4 text-white" />
                              ) : (
                                <div className="w-2 h-2 bg-white rounded-full" />
                              )}
                            </div>
                            {index < grievance.updates.length - 1 && (
                              <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-cyan-500 flex-1 mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <div className="flex items-center gap-2 mb-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-xs font-semibold text-gray-900">
                                  {update.date}
                                </span>
                                <span className="text-xs text-gray-500">•</span>
                                <User className="w-4 h-4 text-gray-400" />
                                <span className="text-xs text-gray-600">
                                  {update.by}
                                </span>
                              </div>
                              <p className="text-sm text-gray-700">
                                {update.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resolution (if resolved) */}
                {grievance.status === "Resolved" && grievance.resolution && (
                  <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <p className="text-sm font-semibold text-green-900">
                        Resolution
                      </p>
                    </div>
                    <p className="text-sm text-gray-700">
                      {grievance.resolution}
                    </p>
                    {grievance.resolvedDate && (
                      <p className="text-xs text-gray-600 mt-2">
                        Resolved on: {grievance.resolvedDate}
                      </p>
                    )}
                  </div>
                )}

                {/* Expected Resolution (if in progress) */}
                {(grievance.status === "Open" ||
                  grievance.status === "In Progress") &&
                  grievance.expectedResolution && (
                    <div className="bg-yellow-50 rounded-lg p-4 border-2 border-yellow-200">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-yellow-600" />
                        <p className="text-sm font-semibold text-yellow-900">
                          Expected Resolution:{" "}
                          <span className="font-normal">
                            {grievance.expectedResolution}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
