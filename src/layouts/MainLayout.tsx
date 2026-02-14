import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { logout } from "@/store/slices/authSlice";
import { ROUTES } from "@/constants";
import { Button } from "@/components";

export const MainLayout: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              to={ROUTES.DASHBOARD}
              className="text-xl font-bold text-primary"
            >
              Ethara
            </Link>
            <nav className="flex gap-4">
              <Link
                to={ROUTES.DASHBOARD}
                className="text-sm hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to={ROUTES.EMPLOYEES}
                className="text-sm hover:text-primary transition-colors"
              >
                Employees
              </Link>
              <Link
                to={ROUTES.ATTENDANCE}
                className="text-sm hover:text-primary transition-colors"
              >
                Attendance
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {user?.full_name}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};
