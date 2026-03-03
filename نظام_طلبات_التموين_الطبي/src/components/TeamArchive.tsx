import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

// قائمة رموز الفرق
const teamLocations = [
  ...Array.from({ length: 12 }, (_, i) => `جنوب ${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `سريع ${i + 1}`)
];

export default function TeamArchive() {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  
  const teamRequests = useQuery(
    api.supplies.getRequestsByLocation, 
    selectedTeam ? { location: selectedTeam } : "skip"
  );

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

  const generateWhatsAppMessage = (request: any) => {
    const header = `*طلب تموين طبي*
قطاع عمليات جنوب مدينة الرياض

📋 *تفاصيل الطلب:*
• نوع الفرقة: ${request.teamType}
• الموقع: ${request.location}
• التاريخ: ${request.date}
• الاسم: ${request.requesterName}
• الرقم الوظيفي: ${request.employeeCode}
${request.notes ? `• ملاحظات: ${request.notes}` : ''}

📦 *الأصناف المطلوبة:*`;

    const itemsList = request.items
      .map((item: any, index: number) => 
        `${index + 1}. ${item.nameAr} - ${item.nameEn} (${item.quantity} ${item.unit})`
      )
      .join('\n');

    const message = `${header}\n${itemsList}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">أرشيف طلبات الفرق</h3>
      
      {/* اختيار الفرقة */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          اختر الفرقة لعرض طلباتها
        </label>
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="">اختر الفرقة</option>
          {teamLocations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      {/* عرض الطلبات */}
      {!selectedTeam ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">📋</div>
          <p className="text-gray-500">يرجى اختيار فرقة لعرض طلباتها</p>
        </div>
      ) : teamRequests === undefined ? (
        <div className="flex justify-center items-center min-h-96">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        </div>
      ) : teamRequests.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">📋</div>
          <p className="text-gray-500">لا توجد طلبات لهذه الفرقة</p>
        </div>
      ) : (
        <div>
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-900">
              طلبات فرقة {selectedTeam} ({teamRequests.length} طلب)
            </h4>
          </div>
          
          <div className="space-y-4">
            {teamRequests.map((request) => (
              <div key={request._id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900">
                      طلب من: {request.requesterName}
                    </h5>
                    <p className="text-sm text-gray-600">
                      الرقم الوظيفي: {request.employeeCode} | نوع الفرقة: {request.teamType} | التاريخ: {request.date}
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
                  <h6 className="font-medium text-gray-900 mb-2">الأصناف المطلوبة ({request.items.length}):</h6>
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

                {/* زر إرسال عبر الواتساب */}
                <div className="flex gap-3">
                  <button
                    onClick={() => generateWhatsAppMessage(request)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium flex items-center gap-2"
                  >
                    📱 إرسال عبر الواتساب
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
