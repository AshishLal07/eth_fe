import React, { useState, useEffect } from "react";
import { attendanceService, employeeService } from "@/services";
import { AttendanceForm, AttendanceCard, Loading } from "@/components";
import type { IAttendance, IMarkAttendanceRequest, IEmployee } from "@/types";
import type { MarkAttendanceFormData } from "@/schemas/attendance.schema";
import { Button, Card, CardContent } from "@/components";

export const AttendancePage: React.FC = () => {
  const [attendances, setAttendances] = useState<IAttendance[]>([]);
  const [employees, setEmployees] = useState<IEmployee[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filterEmployeeId, setFilterEmployeeId] = useState<string>("");

  useEffect(() => {
    fetchAttendances();
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await employeeService.getAll();
      if ("items" in response) {
        setEmployees(response.items);
      } else {
        setEmployees(response as unknown as IEmployee[]);
      }
    } catch (err) {
      console.error("Failed to fetch employees:", err);
    }
  };

  const fetchAttendances = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await attendanceService.getAll();
      if ("items" in response) {
        setAttendances(response.items);
      } else {
        setAttendances(response as unknown as IAttendance[]);
      }
    } catch (err: any) {
      setError(
        err.response?.data?.detail || "Failed to fetch attendance records",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkAttendance = async (data: MarkAttendanceFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      await attendanceService.create(data as IMarkAttendanceRequest);
      await fetchAttendances();
      setShowForm(false);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to mark attendance");
    } finally {
      setIsLoading(false);
    }
  };

  const getEmployeeName = (employeeId: string) => {
    const employee = employees.find((emp) => emp.employee_id === employeeId);
    return employee?.full_name;
  };

  const filteredAttendances = filterEmployeeId
    ? attendances.filter((att) => att.employee_id === filterEmployeeId)
    : attendances;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Attendance</h1>
          <p className="text-muted-foreground">Track employee attendance</p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>Mark Attendance</Button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      {showForm && (
        <AttendanceForm
          onSubmit={handleMarkAttendance}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}

      {!showForm && (
        <>
          {/* Filter Section */}
          <Card>
            <CardContent className="py-4">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">
                    Filter by Employee
                  </label>
                  <select
                    value={filterEmployeeId}
                    onChange={(e) => setFilterEmployeeId(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">All Employees</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.employee_id}>
                        {emp.employee_id} - {emp.full_name}
                      </option>
                    ))}
                  </select>
                </div>
                {filterEmployeeId && (
                  <Button
                    variant="outline"
                    onClick={() => setFilterEmployeeId("")}
                  >
                    Clear Filter
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Attendance Records */}
          <div className="space-y-4">
            {isLoading && attendances.length === 0 ? (
              <Loading text="Loading attendance records..." />
            ) : filteredAttendances.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground mb-4">
                    {filterEmployeeId
                      ? "No attendance records found for this employee"
                      : "No attendance records found"}
                  </p>
                  <Button onClick={() => setShowForm(true)}>
                    Mark Your First Attendance
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredAttendances.map((attendance) => (
                  <AttendanceCard
                    key={attendance.id}
                    attendance={attendance}
                    employeeName={getEmployeeName(attendance.employee_id)}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
