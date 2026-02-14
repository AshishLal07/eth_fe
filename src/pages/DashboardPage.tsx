import React, { useEffect, useState } from "react";
import { employeeService, attendanceService } from "@/services";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Loading,
  StatCard,
  UsersIcon,
  CheckCircleIcon,
  XCircleIcon,
  ActivityIcon,
} from "@/components";
import type { IEmployee, IAttendance } from "@/types";
import { formatShortDateTime } from "@/utils";

interface DashboardStats {
  totalEmployees: number;
  todayPresent: number;
  todayAbsent: number;
  totalAttendanceToday: number;
}

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    todayPresent: 0,
    todayAbsent: 0,
    totalAttendanceToday: 0,
  });
  const [recentAttendance, setRecentAttendance] = useState<IAttendance[]>([]);
  const [employees, setEmployees] = useState<IEmployee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch employees
      const empResponse = await employeeService.getAll();
      const employeeList =
        "items" in empResponse
          ? empResponse.items
          : (empResponse as unknown as IEmployee[]);
      setEmployees(employeeList);

      // Fetch attendance records
      const attResponse = await attendanceService.getAll(1, 50);
      const attendanceList =
        "items" in attResponse
          ? attResponse.items
          : (attResponse as unknown as IAttendance[]);
      setRecentAttendance(attendanceList.slice(0, 10)); // Latest 10 records

      // Calculate today's stats
      const today = new Date().toISOString().split("T")[0];
      const todayAttendance = attendanceList.filter((att) => {
        const attDate = new Date(att.date).toISOString().split("T")[0];
        return attDate === today;
      });

      const presentCount = todayAttendance.filter(
        (att) => att.status === "present",
      ).length;
      const absentCount = todayAttendance.filter(
        (att) => att.status === "absent",
      ).length;

      setStats({
        totalEmployees: employeeList.length,
        todayPresent: presentCount,
        todayAbsent: absentCount,
        totalAttendanceToday: todayAttendance.length,
      });
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  const getEmployeeName = (employeeId: string) => {
    const employee = employees.find((emp) => emp.employee_id === employeeId);
    return employee?.full_name || employeeId;
  };

  const getStatusColor = (status: string) => {
    return status === "present"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-red-100 text-red-800 border-red-200";
  };

  const attendanceRate =
    stats.totalEmployees > 0
      ? ((stats.todayPresent / stats.totalEmployees) * 100).toFixed(1)
      : "0";

  if (isLoading) {
    return <Loading text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your attendance system
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      {/* Statistics Cards - Now using reusable StatCard component */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          description="Active employees in system"
          icon={<UsersIcon />}
        />

        <StatCard
          title="Present Today"
          value={stats.todayPresent}
          description={`Out of ${stats.totalAttendanceToday} marked`}
          icon={<CheckCircleIcon />}
          valueClassName="text-2xl font-bold text-green-600"
        />

        <StatCard
          title="Absent Today"
          value={stats.todayAbsent}
          description={`Out of ${stats.totalAttendanceToday} marked`}
          icon={<XCircleIcon />}
          valueClassName="text-2xl font-bold text-red-600"
        />

        <StatCard
          title="Attendance Rate"
          value={`${attendanceRate}%`}
          description="Based on total employees"
          icon={<ActivityIcon />}
        />
      </div>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          {recentAttendance.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No attendance records yet
            </p>
          ) : (
            <div className="space-y-3">
              {recentAttendance.map((attendance) => (
                <div
                  key={attendance.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium">
                      {getEmployeeName(attendance.employee_id)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {attendance.employee_id} •{" "}
                      {formatShortDateTime(attendance.created_at)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                      attendance.status,
                    )}`}
                  >
                    {attendance.status.charAt(0).toUpperCase() +
                      attendance.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
