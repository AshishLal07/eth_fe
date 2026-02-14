import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  markAttendanceSchema,
  type MarkAttendanceFormData,
  AttendanceStatus,
} from "@/schemas/attendance.schema";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components";
import { employeeService } from "@/services";
import type { IEmployee } from "@/types";

interface AttendanceFormProps {
  onSubmit: (data: MarkAttendanceFormData) => void | Promise<void>;
  onCancel?: () => void;
  isLoading?: boolean;
}

export const AttendanceForm: React.FC<AttendanceFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [employees, setEmployees] = useState<IEmployee[]>([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MarkAttendanceFormData>({
    resolver: zodResolver(markAttendanceSchema),
    defaultValues: {
      employee_id: "",
      attendance_date: today,
      status: AttendanceStatus.PRESENT,
    },
  });

  useEffect(() => {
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
    } finally {
      setLoadingEmployees(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mark Attendance</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <div>
            <label
              htmlFor="employee_id"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block"
            >
              Employee
            </label>
            <select
              id="employee_id"
              {...register("employee_id")}
              disabled={loadingEmployees || isLoading}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select an employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.employee_id}>
                  {emp.employee_id} - {emp.full_name}
                </option>
              ))}
            </select>
            {errors.employee_id && (
              <p className="text-sm text-red-600 mt-1">
                {errors.employee_id.message}
              </p>
            )}
          </div>

          <Input
            type="date"
            label="Date"
            max={today}
            error={errors.attendance_date?.message}
            {...register("attendance_date")}
          />

          <div>
            <label className="text-sm font-medium leading-none mb-3 block">
              Status
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value={AttendanceStatus.PRESENT}
                  {...register("status")}
                  className="h-4 w-4 border-gray-300 text-primary-800 focus:ring-primary-800"
                />
                <span className="text-sm">Present</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value={AttendanceStatus.ABSENT}
                  {...register("status")}
                  className="h-4 w-4 border-gray-300 text-primary-800 focus:ring-primary-800"
                />
                <span className="text-sm">Absent</span>
              </label>
            </div>
            {errors.status && (
              <p className="text-sm text-red-600 mt-1">
                {errors.status.message}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex gap-2 justify-end">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={isLoading || loadingEmployees}>
            {isLoading ? "Marking..." : "Mark Attendance"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
