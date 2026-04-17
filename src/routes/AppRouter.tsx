import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "@/presentation/layouts/MainLayout";

// Named export — needs .then() to wrap as default
const HomePage = lazy(() =>
  import("@/presentation/pages/HomePage").then((m) => ({ default: m.HomePage }))
);
const ProfilePage = lazy(() => import("@/presentation/pages/ProfilePage"));
const CompanyList = lazy(() => import("@/presentation/pages/CompanyList"));

export default function AppRouter() {
  return (
    <Suspense
      fallback={
        <p className="text-center text-sm text-gray-500 mt-10">Loading…</p>
      }
    >
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/companies" element={<CompanyList />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
