import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { medicalSupplies } from "../../convex/supplies";
import { toast } from "sonner";

interface SelectedItem {
  id: number;
  nameAr: string;
  nameEn: string;
  unit: string;
  quantity: number;
}

// قائمة رموز الفرق
const teamLocations = [
  ...Array.from({ length: 12 }, (_, i) => `جنوب ${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `سريع ${i + 1}`)
];

export default function SupplyRequestForm() {
  const [formData, setFormData] = useState({
    teamType: "",
    location: "",
    date: new Date().toISOString().split('T')[0],
    requesterName: "",
    employeeCode: "",
    notes: "",
  });

  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createRequest = useMutation(api.supplies.createSupplyRequest);

  const filteredSupplies = medicalSupplies.filter(
    (item) =>
      item.nameAr.includes(searchTerm) ||
      item.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getItemQuantity = (id: number) => {
    const item = selectedItems.find(item => item.id === id);
    return item ? item.quantity : 0;
  };

  const updateQuantity = (supply: typeof medicalSupplies[0], newQuantity: number) => {
    if (newQuantity <= 0) {
      setSelectedItems(selectedItems.filter((item) => item.id !== supply.id));
    } else {
      const existingItem = selectedItems.find((item) => item.id === supply.id);
      if (existingItem) {
        setSelectedItems(
          selectedItems.map((item) =>
            item.id === supply.id ? { ...item, quantity: newQuantity } : item
          )
        );
      } else {
        setSelectedItems([
          ...selectedItems,
          { ...supply, quantity: newQuantity },
        ]);
      }
    }
  };

  const generateWhatsAppMessage = () => {
    const header = `*طلب تموين طبي*
قطاع عمليات جنوب مدينة الرياض

📋 *تفاصيل الطلب:*
• نوع الفرقة: ${formData.teamType}
• الموقع: ${formData.location}
• التاريخ: ${formData.date}
• الاسم: ${formData.requesterName}
• الرقم الوظيفي: ${formData.employeeCode}
${formData.notes ? `• ملاحظات: ${formData.notes}` : ''}

📦 *الأصناف المطلوبة:*`;

    const itemsList = selectedItems
      .map((item, index) => 
        `${index + 1}. ${item.nameAr} - ${item.nameEn} (${item.quantity} ${item.unit})`
      )
      .join('\n');

    const message = `${header}\n${itemsList}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    return whatsappUrl;
  };

  const handleSubmitAndSend = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedItems.length === 0) {
      toast.error("يرجى اختيار صنف واحد على الأقل");
      return;
    }

    setIsSubmitting(true);
    try {
      // حفظ الطلب في قاعدة البيانات
      await createRequest({
        ...formData,
        items: selectedItems,
      });
      
      // فتح الواتساب
      const whatsappUrl = generateWhatsAppMessage();
      window.open(whatsappUrl, '_blank');
      
      toast.success("تم حفظ الطلب وفتح الواتساب بنجاح");
      
      // إعادة تعيين النموذج
      setFormData({
        teamType: "",
        location: "",
        date: new Date().toISOString().split('T')[0],
        requesterName: "",
        employeeCode: "",
        notes: "",
      });
      setSelectedItems([]);
    } catch (error) {
      toast.error("حدث خطأ أثناء حفظ الطلب");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">إنشاء طلب تموين طبي جديد</h3>
      
      <form onSubmit={handleSubmitAndSend} className="space-y-6">
        {/* معلومات الطلب الأساسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نوع الفرقة *
            </label>
            <select
              value={formData.teamType}
              onChange={(e) => setFormData({ ...formData, teamType: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">اختر نوع الفرقة</option>
              <option value="BLS">BLS</option>
              <option value="ALS">ALS</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رمز الفرقة *
            </label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">اختر رمز الفرقة</option>
              {teamLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              التاريخ *
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم *
            </label>
            <input
              type="text"
              value={formData.requesterName}
              onChange={(e) => setFormData({ ...formData, requesterName: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="أدخل اسم مقدم الطلب"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الرقم الوظيفي *
            </label>
            <input
              type="text"
              value={formData.employeeCode}
              onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="أدخل الرقم الوظيفي"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ملاحظات
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="أدخل أي ملاحظات إضافية"
            />
          </div>
        </div>

        {/* اختيار الأصناف */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">اختيار الأصناف المطلوبة</h4>
          
          {/* البحث */}
          <div className="mb-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن الأصناف..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* قائمة الأصناف مع أزرار الكمية */}
          <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto border border-gray-200 rounded-md p-4">
            {filteredSupplies.map((supply) => {
              const quantity = getItemQuantity(supply.id);
              return (
                <div
                  key={supply.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">{supply.nameAr}</div>
                    <div className="text-xs text-gray-500">{supply.nameEn}</div>
                    <div className="text-xs text-gray-400">الوحدة: {supply.unit}</div>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <button
                      type="button"
                      onClick={() => updateQuantity(supply, quantity - 1)}
                      disabled={quantity === 0}
                      className="w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium text-sm">
                      {quantity > 0 ? quantity : '0'}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(supply, quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ملخص الأصناف المختارة */}
        {selectedItems.length > 0 && (
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">ملخص الأصناف المختارة ({selectedItems.length})</h4>
            <div className="bg-gray-50 rounded-md p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {selectedItems.map((item) => (
                  <div key={item.id} className="text-sm p-2 bg-white rounded border">
                    <div className="font-medium text-gray-900">{item.nameAr}</div>
                    <div className="text-gray-600">{item.nameEn}</div>
                    <div className="text-gray-500 font-medium">الكمية: {item.quantity} {item.unit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* زر الإرسال والحفظ */}
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isSubmitting || selectedItems.length === 0}
            className="bg-red-600 text-white py-3 px-8 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg flex items-center gap-2"
          >
            {isSubmitting ? "جاري الإرسال..." : "📱 إرسال وحفظ"}
          </button>
        </div>
      </form>
    </div>
  );
}
