import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Toaster } from "sonner";
import { useState } from "react";
import SupplyRequestForm from "./components/SupplyRequestForm";
import RequestsManagement from "./components/RequestsManagement";
import MyRequests from "./components/MyRequests";
import TeamArchive from "./components/TeamArchive";

export default function App() {
  const [activeTab, setActiveTab] = useState<"request" | "archive" | "manage">("request");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50" dir="rtl">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-center items-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-red-600">نظام طلبات التموين</h1>
              <p className="text-sm text-gray-600">قطاع عمليات جنوب مدينة الرياض</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Content activeTab={activeTab} setActiveTab={setActiveTab} />
      </main>
      <Toaster />
    </div>
  );
}

function Content({ 
  activeTab, 
  setActiveTab 
}: { 
  activeTab: "request" | "archive" | "manage";
  setActiveTab: (tab: "request" | "archive" | "manage") => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">نظام طلبات التموين</h2>
        <p className="text-gray-600 mb-6">
          قطاع عمليات جنوب مدينة الرياض - يمكنك إنشاء طلبات التموين الطبي وإدارتها من هنا
        </p>
        
        {/* التبويبات */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8 space-x-reverse">
            <button
              onClick={() => setActiveTab("request")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "request"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              إنشاء طلب جديد
            </button>
            <button
              onClick={() => setActiveTab("archive")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "archive"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              أرشيف الطلبات
            </button>
            <button
              onClick={() => setActiveTab("manage")}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === "manage"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              إدارة الطلبات
            </button>
          </nav>
        </div>
      </div>

      {/* محتوى التبويبات */}
      {activeTab === "request" && <SupplyRequestForm />}
      {activeTab === "archive" && <TeamArchive />}
      {activeTab === "manage" && <RequestsManagement />}
    </div>
  );
}
