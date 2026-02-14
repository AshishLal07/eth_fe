import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createEmployeeSchema,
  type CreateEmployeeFormData,
} from "@/schemas/employee.schema";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components";

interface EmployeeFormProps {
  onSubmit: (data: CreateEmployeeFormData) => void | Promise<void>;
  onCancel?: () => void;
  isLoading?: boolean;
  initialValues?: Partial<CreateEmployeeFormData>;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
  initialValues,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateEmployeeFormData>({
    resolver: zodResolver(createEmployeeSchema),
    defaultValues: {
      employee_id: initialValues?.employee_id || "",
      full_name: initialValues?.full_name || "",
      email: initialValues?.email || "",
      department: initialValues?.department || "",
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {initialValues ? "Edit Employee" : "Add New Employee"}
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <Input
            type="text"
            label="Employee ID"
            placeholder="e.g., EMP001"
            error={errors.employee_id?.message}
            disabled={!!initialValues?.employee_id} // Prevent editing employee_id
            {...register("employee_id")}
          />
          <Input
            type="text"
            label="Full Name"
            placeholder="Enter employee's full name"
            error={errors.full_name?.message}
            {...register("full_name")}
          />
          <Input
            type="email"
            label="Email"
            placeholder="employee@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            type="text"
            label="Department"
            placeholder="e.g., Engineering, Sales, HR"
            error={errors.department?.message}
            {...register("department")}
          />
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
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? "Saving..."
              : initialValues
                ? "Update Employee"
                : "Create Employee"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
