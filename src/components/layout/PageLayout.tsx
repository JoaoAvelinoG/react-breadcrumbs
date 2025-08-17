import { useLocation } from "react-router-dom";
import BreadCrumb from "../layout/Breadcrumb";
import { Header } from "../layout/Header";
import { AppRoutes } from "../../routes";

export const PageLayout = () => {
  // Uso do breadcrumb
  const location = useLocation();

  const generateBreadcrumbItems = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);

    return pathSegments.map((segment, index) => {
      const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
      return {
        label: segment.charAt(0).toUpperCase() + segment.slice(1),
        href,
      };
    });
  };

  const breadcrumbItems = generateBreadcrumbItems();

  return (
    <div className="w-full h-screen bg-zinc-200">
      <Header />

      <main className="container mx-auto">
        <AppRoutes />
      </main>

      <div className="flex justify-center items-center h-full">
        <BreadCrumb items={breadcrumbItems} />
      </div>
    </div>
  );
};
