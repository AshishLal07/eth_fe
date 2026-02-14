import React, { useState, useEffect } from "react";
import { employeeService } from "@/services";
import { EmployeeForm, EmployeeCard, Loading } from "@/components";
import type { IEmployee, ICreateEmployeeRequest } from "@/types";
import type { CreateEmployeeFormData } from "@/schemas/employee.schema";
import { Button, Card, CardContent } from "@/components";

export const EmployeesPage: React.FC = () => {
  const [employees, setEmployees] = useState<IEmployee[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch employees on mount
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await employeeService.getAll();
      if ("items" in response) {
        setEmployees(response.items);
      } else {
        setEmployees(response as unknown as IEmployee[]);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to fetch employees");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateEmployee = async (data: CreateEmployeeFormData) => {
    try {
      setIsLoading(true);
      setError(null);
      await employeeService.create(data as ICreateEmployeeRequest);
      await fetchEmployees();
      setShowForm(false);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to create employee");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEmployee = async (id: string) => {
    if (!confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await employeeService.delete(id);
      await fetchEmployees();
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to delete employee");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="text-muted-foreground">Manage your employees</p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>Add Employee</Button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-md">
          {error}
        </div>
      )}

      {showForm && (
        <EmployeeForm
          onSubmit={handleCreateEmployee}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}

      {!showForm && (
        <div className="space-y-4">
          {isLoading && employees.length === 0 ? (
            <Loading text="Loading employees..." />
          ) : employees.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">No employees found</p>
                <Button onClick={() => setShowForm(true)}>
                  Add Your First Employee
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {employees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  onDelete={handleDeleteEmployee}
                  isLoading={isLoading}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
