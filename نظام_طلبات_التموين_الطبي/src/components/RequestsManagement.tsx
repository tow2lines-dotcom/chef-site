import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

export default function RequestsManagement() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [secretCode, setSecretCode] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [selectedRequest, setSelectedRequest] = useState<Id<"supplyRequests"> | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const allRequests = useQuery(api.supplies.getAllRequests);
  const pendingRequests = useQuery(api.supplies.getRequestsByStatus, { status: "pending" });
  const approvedRequests = useQuery(api.supplies.getRequestsByStatus, { status: "approved" });
  const rejectedRequests = useQuery(api.supplies.getRequestsByStatus, { status: "rejected" });

  const approveRequest = useMutation(api.supplies.approveRequest);
  const rejectRequest = useMutation(api.supplies.rejectRequest);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (secretCode === "sls") {
      setIsAuthenticated(true);
      toast.success("تم تسجيل الدخول بنجاح");
    } else {
      toast.error("الرمز السري غير صحيح");
    }
  };

  const getFilteredRequests = () => {
    switch (statusFilter) {
      case "pending":
        return pendingRequests || [];
      case "approved":
        return approvedRequests || [];
      case "rejected":
        return rejectedRequests || [];
      default:
        return allRequests || [];
    }
  };

  const handleApprove = async (requestId: Id<"supplyRequests">) => {
    try {
      await approveRequest({ requestId });
      toast.success("تم قبول الطلب بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء قبول الطلب");
    }
  };

  const handleReject = async (requestId: Id<"supplyRequests">) => {
    if (!rejectionReason.trim()) {
      toast.error("يرجى إدخال سبب الرفض");
      return;
    }

    try {
      await rejectRequest({ requestId, rejectionReason });
      toast.success("تم رفض الطلب");
      setSelectedRequest(null);
      setRejectionReason("");
    } catch (error) {
      toast.error("حدث خطأ أثناء رفض الطلب");
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">قيد المراجعة</span>;
      case "approved":
        return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">مقبول</span>;
      case "rejected":
        return <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">مرفوض</span>;
      default:
        return null;
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // صفحة تسجيل الدخول
  if (!isAuthenticated) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="max-w-md mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">إدارة الطلبات</h3>
          <p className="text-gray-600 mb-6 text-center">يرجى إدخال الرمز السري للوصول إلى لوحة الإدارة</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الرمز السري
              </label>
              <input
                type="password"
                value={secretCode}
                onChange={(e) => setSecretCode(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="أدخل الرمز السري"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 font-medium"
            >
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  const requests = getFilteredRequests();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900">إدارة طلبات التموين</h3>
        
        <div className="flex items-center gap-4">
          {/* فلتر الحالة */}
          <div className="flex gap-2">
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                statusFilter === "all"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              الكل ({allRequests?.length || 0})
            </button>
            <button
              onClick={() => setStatusFilter("pending")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                statusFilter === "pending"
                  ? "bg-yellow-600 text-white"
                  : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
              }`}
            >
              قيد المراجعة ({pendingRequests?.length || 0})
            </button>
            <button
              onClick={() => setStatusFilter("approved")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                statusFilter === "approved"
                  ? "bg-green-600 text-white"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              مقبول ({approvedRequests?.length || 0})
            </button>
            <button
              onClick={() => setStatusFilter("rejected")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                statusFilter === "rejected"
                  ? "bg-red-600 text-white"
                  : "bg-red-100 text-red-700 hover:bg-red-200"
              }`}
            >
              مرفوض ({rejectedRequests?.length || 0})
            </button>
          </div>
          
          {/* زر تسجيل الخروج */}
          <button
            onClick={() => setIsAuthenticated(false)}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium"
          >
            خروج
          </button>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">📋</div>
          <p className="text-gray-500">لا توجد طلبات</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request._id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    طلب من: {request.requesterName}
                  </h4>
                  <p className="text-sm text-gray-600">
                    الرقم الوظيفي: {request.employeeCode} | الموقع: {request.location} | نوع الفرقة: {request.teamType}
                  </p>
                  <p className="text-sm text-gray-500">
                    تاريخ الإنشاء: {formatDate(request._creationTime)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(request.status)}
                </div>
              </div>

              {request.notes && (
                <div className="mb-4 p-3 bg-gray-50 rounded-md">
                  <p className="text-sm text-gray-700">
                    <strong>ملاحظات:</strong> {request.notes}
                  </p>
                </div>
              )}

              {request.rejectionReason && (
                <div className="mb-4 p-3 bg-red-50 rounded-md">
                  <p className="text-sm text-red-700">
                    <strong>سبب الرفض:</strong> {request.rejectionReason}
                  </p>
                </div>
              )}

              {/* الأصناف المطلوبة */}
              <div className="mb-4">
                <h5 className="font-medium text-gray-900 mb-2">الأصناف المطلوبة ({request.items.length}):</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {request.items.map((item, index) => (
                    <div key={index} className="text-sm p-2 bg-gray-50 rounded">
                      <div className="font-medium">{item.nameAr}</div>
                      <div className="text-gray-600">{item.nameEn}</div>
                      <div className="text-gray-500">الكمية: {item.quantity} {item.unit}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* أزرار الإجراءات */}
              {request.status === "pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(request._id)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium"
                  >
                    قبول الطلب
                  </button>
                  <button
                    onClick={() => setSelectedRequest(request._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 font-medium"
                  >
                    رفض الطلب
                  </button>
                </div>
              )}

              {/* نموذج رفض الطلب */}
              {selectedRequest === request._id && (
                <div className="mt-4 p-4 bg-gray-50 rounded-md">
                  <h6 className="font-medium text-gray-900 mb-2">سبب رفض الطلب:</h6>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="أدخل سبب رفض الطلب..."
                  />
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleReject(request._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 font-medium"
                    >
                      تأكيد الرفض
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRequest(null);
                        setRejectionReason("");
                      }}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 font-medium"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
