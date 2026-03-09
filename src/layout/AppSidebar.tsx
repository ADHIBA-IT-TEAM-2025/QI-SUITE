import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import { getAuthUser } from "../utils/auth";
import { sidebarByRole } from "../config/sidebarConfig";
import { UserRole } from "../data/mockUsers";
import {
  LayoutDashboard,
  Building2,
  Users,
  Settings,
  ClipboardCheck,
  AlertTriangle,
  Search,
  FileCheck,
  XCircle,
  CheckCircle2,
  BarChart3,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  dashboard: <LayoutDashboard />,
  company: <Building2 />,
  users: <Users />,
  settings: <Settings />,
  audit: <ClipboardCheck />,
  deviation: <AlertTriangle />,
  inspection: <Search />,
  fai: <FileCheck />,
  nc: <XCircle />,
  action: <CheckCircle2 />,
  scorecard: <BarChart3 />,
};

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen } = useSidebar();
  const location = useLocation();

  // role as React state
  const [role, setRole] = useState<UserRole>("company_user");

  useEffect(() => {
    const user = getAuthUser();
    if (user?.role) {
      setRole(user.role);
    }
  }, []);

  const sidebarSections = sidebarByRole[role];

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  const renderSections = () => (
    <div className="flex flex-col gap-6">
      {sidebarSections.map((section) => (
        <div key={section.title}>
          {section.title && (isExpanded || isMobileOpen) && (
            <>
              <h2 className="mb-3 text-xs uppercase text-gray-400">
                {section.title}
              </h2>
              <hr className="py-2" />
            </>
          )}

          <ul className="flex flex-col gap-2">
            {section.items.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`menu-item group ${
                    isActive(item.path)
                      ? "menu-item-active"
                      : "menu-item-inactive"
                  }`}
                >
                  {/* Icon */}
                  <span
                    className={`menu-item-icon-size ${isActive(item.path)
                        ? "menu-item-icon-active"
                        : "menu-item-icon-inactive"
                      }`}
                  >
                    {iconMap[item.icon]}
                  </span>
                  {(isExpanded || isMobileOpen) && (
                    <span className="menu-item-text">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200
      w-[240px] px-5
      ${isExpanded ? "lg:w-[240px] lg:px-5" : "lg:w-[70px] lg:px-2"}
      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0`}
    >
      {/* Logo */}
      <div className="py-5 flex justify-center">
        <Link to="/dashboard">
          {isExpanded || isMobileOpen ? (
            <>
              <img
                className="dark:hidden"
                src="/images/logo/Qui-suite-website/qi-full-logo.png"
                alt="Logo"
                width={180}
                height={40}
              />
              <img
                className="hidden dark:block"
                src="/images/logo/Qui-suite-website/qi-full-logo-white.png"
                alt="Logo"
                width={180}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/logo/Qui-suite-website/qi-small-logo.png"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>

      {/* Menu */}
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mt-5">{renderSections()}</nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
