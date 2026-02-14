import React from "react";
import { Card, CardHeader, CardTitle, CardContent, Button } from "@/components";
import type { IEmployee } from "@/types";

interface EmployeeCardProps {
  employee: IEmployee;
  onDelete?: (id: string) => void;
  onEdit?: (employee: IEmployee) => void;
  isLoading?: boolean;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({
  employee,
  onDelete,
  onEdit,
  isLoading = false,
}) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{employee.full_name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {employee.employee_id}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Email
          </p>
          <p className="text-sm mt-1">{employee.email}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Department
          </p>
          <p className="text-sm mt-1">{employee.department}</p>
        </div>
        {(onEdit || onDelete) && (
          <div className="flex gap-2 pt-2 border-t">
            {onEdit && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onEdit(employee)}
                disabled={isLoading}
                className="flex-1"
              >
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onDelete(employee.id)}
                disabled={isLoading}
                className="flex-1"
              >
                Delete
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
