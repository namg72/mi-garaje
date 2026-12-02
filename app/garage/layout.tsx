import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Toaster } from "@/components/ui/toast";
import { ReactNode, Suspense } from "react";

const Home = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Header />
      </div>
      <div className="flex flex-1">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="w-60 shrink-0 border-r border-border bg-sidebar"
            />
          }
        >
          <Sidebar />
        </Suspense>
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
      <Toaster timeout={3000} />
    </div>
  );
};

export default Home;
