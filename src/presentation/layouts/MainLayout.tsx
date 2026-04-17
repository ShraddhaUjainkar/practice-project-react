import { Outlet } from "react-router-dom";
import { Header } from "@/presentation/components/layout/Header";
import { Footer } from "@/presentation/components/layout/Footer";

export function MainLayout() {
  return (
    <div className="h-screen bg-gray-100 text-gray-900">
      <Header />
      <div className="flex h-full flex-col pt-16">
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl px-4 py-6">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

