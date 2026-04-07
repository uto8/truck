import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { mockCurrentUser } from "@/lib/mock-data";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // テストモード: モックデータ使用
  const userName = mockCurrentUser.name;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header userName={userName} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
