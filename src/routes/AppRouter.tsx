import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "@/presentation/layouts/MainLayout";
import { HomePage } from "@/presentation/pages/HomePage";
import ProfilePage from "@/presentation/pages/ProfilePage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}
