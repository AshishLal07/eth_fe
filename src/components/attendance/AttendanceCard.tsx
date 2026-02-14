import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components";
import type { IAttendance } from "@/types";

interface AttendanceCardProps {
  attendance: IAttendance;
  employeeName?: string;
}

export const AttendanceCard: React.FC<AttendanceCardProps> = ({
  attendance,
  employeeName,
}) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    return status === "present"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-red-100 text-red-800 border-red-200";
  };

  const getStatusBadge = (status: string) => {
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
          status,
        )}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">
              {employeeName || attendance.employee_id}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {formatDate(attendance.date)}
            </p>
          </div>
          {getStatusBadge(attendance.status)}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-xs text-muted-foreground">
          Marked: {new Date(attendance.created_at).toLocaleString()}
        </div>
      </CardContent>
    </Card>
  );
};
