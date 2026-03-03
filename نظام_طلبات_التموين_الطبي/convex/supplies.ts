import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// قائمة الأصناف الطبية
export const medicalSupplies = [
  // المستلزمات العامة
  { id: 1, nameAr: "قطع شاش مربع 10×10", nameEn: "Non-sterile dressing 10×10", unit: "علبة" },
  { id: 2, nameAr: "قطع شاش مربع 5×5", nameEn: "Non-sterile dressing 5×5", unit: "علبة" },
  { id: 3, nameAr: "رباط مثلث", nameEn: "Triangular bandage", unit: "حبة" },
  { id: 4, nameAr: "رباط شاش", nameEn: "Bandage roll", unit: "حبة" },
  { id: 5, nameAr: "مسحات كحولية", nameEn: "Alcohol swab", unit: "علبة" },
  { id: 6, nameAr: "أداة تنقيط", nameEn: "IV set", unit: "حبة" },
  { id: 7, nameAr: "قناع حقيبة بصمام للكبار", nameEn: "BVM / Adult", unit: "حبة" },
  { id: 8, nameAr: "قناع حقيبة بصمام للصغار", nameEn: "BVM / Ped", unit: "حبة" },
  { id: 9, nameAr: "قناع حقيبة بصمام لحديثي الولادة", nameEn: "BVM / INF", unit: "حبة" },
  
  // القساطر والإبر
  { id: 10, nameAr: "قسطرة وريدية 14", nameEn: "IV Cannula 14", unit: "حبة" },
  { id: 11, nameAr: "قسطرة وريدية 16", nameEn: "IV Cannula 16", unit: "حبة" },
  { id: 12, nameAr: "قسطرة وريدية 18", nameEn: "IV Cannula 18", unit: "حبة" },
  { id: 13, nameAr: "قسطرة وريدية 20", nameEn: "IV Cannula 20", unit: "حبة" },
  { id: 14, nameAr: "قسطرة وريدية 22", nameEn: "IV Cannula 22", unit: "حبة" },
  { id: 15, nameAr: "قسطرة وريدية 24", nameEn: "IV Cannula 24", unit: "حبة" },
  
  // أجهزة السكر
  { id: 16, nameAr: "أشرطة تحليل سكر", nameEn: "Gluco Check Strips", unit: "علبة" },
  { id: 17, nameAr: "واخزات جهاز السكر", nameEn: "Gluco Check Needles", unit: "علبة" },
  
  // الإبر العظمية والمحاقن
  { id: 18, nameAr: "إبرة عظمية كبار", nameEn: "IO Needle Adult", unit: "حبة" },
  { id: 19, nameAr: "إبرة عظمية صغار", nameEn: "IO Needle Ped", unit: "حبة" },
  { id: 20, nameAr: "محقن بلاستيك 3 مل", nameEn: "Syringe 3 ml", unit: "حبة" },
  { id: 21, nameAr: "محقن بلاستيك 5 مل", nameEn: "Syringe 5 ml", unit: "حبة" },
  { id: 22, nameAr: "محقن بلاستيك 10 مل", nameEn: "Syringe 10 ml", unit: "حبة" },
  
  // الجبائر والضمادات
  { id: 23, nameAr: "جبيرة عنقية كبار قابلة للتعديل", nameEn: "C-collar Adjustable Adult", unit: "حبة" },
  { id: 24, nameAr: "جبيرة عنقية صغار قابلة للتعديل", nameEn: "C-collar Adjustable Ped", unit: "حبة" },
  { id: 25, nameAr: "ضماد معقم للإصابات الكبيرة", nameEn: "Multi Trauma Bandage", unit: "حبة" },
  { id: 26, nameAr: "ضماد حروق", nameEn: "Burn Pad", unit: "حبة" },
  
  // مفروشات وبطانيات
  { id: 27, nameAr: "شرشف قطني", nameEn: "Cotton Sheet", unit: "حبة" },
  { id: 28, nameAr: "شرشف رول ورقي", nameEn: "Paper Roll", unit: "حبة" },
  { id: 29, nameAr: "بطانية عادية", nameEn: "Blanket", unit: "حبة" },
  { id: 30, nameAr: "بطانية إنقاذ", nameEn: "Emergency Blanket", unit: "حبة" },
  
  // أدوات إضافية
  { id: 31, nameAr: "بلاستر (لاصق)", nameEn: "Plaster", unit: "علبة" },
  { id: 32, nameAr: "طقم توليد", nameEn: "Delivery OB Kit", unit: "حبة" },
  { id: 33, nameAr: "أكياس ثلج", nameEn: "Ice Bag", unit: "حبة" },
  { id: 34, nameAr: "أحزمة", nameEn: "Straps", unit: "حبة" },
  { id: 35, nameAr: "كمام وجه ورقي", nameEn: "Face Mask", unit: "علبة" },
  { id: 36, nameAr: "كمام N95", nameEn: "Face Mask N95", unit: "حبة" },
  { id: 37, nameAr: "لباس واقي", nameEn: "Gown", unit: "حبة" },
  { id: 38, nameAr: "نظارات واقية", nameEn: "Glass Protector", unit: "حبة" },
  { id: 39, nameAr: "غطاء وجه", nameEn: "Face Shield", unit: "حبة" },
  { id: 40, nameAr: "قفازات قوية التحمل M", nameEn: "Gloves M", unit: "علبة" },
  { id: 41, nameAr: "قفازات قوية التحمل L", nameEn: "Gloves L", unit: "علبة" },
  { id: 42, nameAr: "قفازات قوية التحمل XL", nameEn: "Gloves XL", unit: "علبة" },
  
  // الأكسجين والتنفس
  { id: 43, nameAr: "قناع أكسجين NRB للكبار", nameEn: "NRB Mask / Adult", unit: "حبة" },
  { id: 44, nameAr: "قناع أكسجين NRB للصغار", nameEn: "NRB Mask / Ped", unit: "حبة" },
  { id: 45, nameAr: "قناع أكسجين بسيط للكبار", nameEn: "O2 Simple Mask / Adult", unit: "حبة" },
  { id: 46, nameAr: "قناع أكسجين بسيط للصغار", nameEn: "O2 Simple Mask / Ped", unit: "حبة" },
  { id: 47, nameAr: "قناع نيبواليزر للكبار", nameEn: "Neb Mask / Adult", unit: "حبة" },
  { id: 48, nameAr: "قناع نيبواليزر للصغار", nameEn: "Neb Mask / Ped", unit: "حبة" },
  { id: 49, nameAr: "قنية أنفية", nameEn: "Nasal Cannula", unit: "حبة" },
  { id: 50, nameAr: "طقم ممرات فموية", nameEn: "OPA Set", unit: "حبة" },
  
  // مجاري الهواء والتنبيب
  { id: 51, nameAr: "طقم ممرات أنفية", nameEn: "NPA Set", unit: "حبة" },
  { id: 52, nameAr: "خوافض لسان", nameEn: "Tongue Depressor", unit: "حبة" },
  { id: 53, nameAr: "تورنكيت (عاصبة)", nameEn: "Tourniquet", unit: "حبة" },
  { id: 54, nameAr: "أنبوب رغامي مقاس 3", nameEn: "ETT 3", unit: "حبة" },
  { id: 55, nameAr: "أنبوب رغامي مقاس 3.5", nameEn: "ETT 3.5", unit: "حبة" },
  { id: 56, nameAr: "أنبوب رغامي مقاس 4", nameEn: "ETT 4", unit: "حبة" },
  { id: 57, nameAr: "أنبوب رغامي مقاس 4.5", nameEn: "ETT 4.5", unit: "حبة" },
  { id: 58, nameAr: "أنبوب رغامي مقاس 5", nameEn: "ETT 5", unit: "حبة" },
  { id: 59, nameAr: "أنبوب رغامي مقاس 5.5", nameEn: "ETT 5.5", unit: "حبة" },
  { id: 60, nameAr: "أنبوب رغامي مقاس 6", nameEn: "ETT 6", unit: "حبة" },
  { id: 61, nameAr: "أنبوب رغامي مقاس 6.5", nameEn: "ETT 6.5", unit: "حبة" },
  { id: 62, nameAr: "أنبوب رغامي مقاس 7", nameEn: "ETT 7", unit: "حبة" },
  { id: 63, nameAr: "أنبوب رغامي مقاس 7.5", nameEn: "ETT 7.5", unit: "حبة" },
  { id: 64, nameAr: "أنبوب رغامي مقاس 8", nameEn: "ETT 8", unit: "حبة" },
  { id: 65, nameAr: "أنبوب رغامي مقاس 8.5", nameEn: "ETT 8.5", unit: "حبة" },
  { id: 66, nameAr: "أنبوب رغامي مقاس 9", nameEn: "ETT 9", unit: "حبة" },
  { id: 67, nameAr: "جل مزلق", nameEn: "KY Jelly", unit: "حبة" },
  { id: 68, nameAr: "مرطب أكسجين", nameEn: "O2 Humidifier", unit: "حبة" },
  { id: 69, nameAr: "ينكر + أنبوب شفط", nameEn: "Yankauer + Suction Tube", unit: "حبة" },
  { id: 70, nameAr: "مثبت أنبوب رغامي", nameEn: "ETT Holder", unit: "حبة" },
  
  // التعقيم والمراقبة
  { id: 71, nameAr: "معقم أيدي", nameEn: "Hand Sterile Gel", unit: "حبة" },
  { id: 72, nameAr: "بخاخ تعقيم معدات", nameEn: "Equipment Sterile Spray", unit: "حبة" },
  { id: 73, nameAr: "بخاخ تعقيم أسطح", nameEn: "Surface Sterile Spray", unit: "حبة" },
  { id: 74, nameAr: "أقطاب تخطيط قلب كبار", nameEn: "Adult ECG Electrode (LIFEPAK)", unit: "علبة" },
  { id: 75, nameAr: "أقطاب تخطيط قلب صغار", nameEn: "Ped ECG Electrode (LIFEPAK)", unit: "علبة" },
  { id: 76, nameAr: "أقطاب صدمات قلب كبار", nameEn: "Adult Defib Pads (LIFEPAK/AED)", unit: "حبة" },
  { id: 77, nameAr: "أقطاب صدمات قلب صغار", nameEn: "Ped Defib Pads (LIFEPAK/AED)", unit: "حبة" },
  { id: 78, nameAr: "ورق تخطيط القلب", nameEn: "ECG Paper Roll (LIFEPAK)", unit: "علبة" },
  
  // الأجهزة
  { id: 79, nameAr: "جهاز قياس الأكسجين", nameEn: "Pulse Oximeter", unit: "جهاز" },
  { id: 80, nameAr: "جهاز صدمات القلب الآلي", nameEn: "AED", unit: "جهاز" },
  { id: 81, nameAr: "جهاز قياس العلامات الحيوية", nameEn: "Vital Signs Monitor", unit: "جهاز" },
  { id: 82, nameAr: "جهاز شفط يدوي متنقل", nameEn: "Portable Manual Suction", unit: "حبة" },
  { id: 83, nameAr: "جهاز إدخال الإبرة العظمية", nameEn: "IO EZ Kit", unit: "جهاز" },
  { id: 84, nameAr: "سماعة طبية", nameEn: "Stethoscope", unit: "حبة" },
  { id: 85, nameAr: "مقص ضمادات", nameEn: "Trauma Scissors", unit: "حبة" },
  { id: 86, nameAr: "مقص جراحي", nameEn: "Surgical Scissors", unit: "حبة" },
  { id: 87, nameAr: "ميزان حرارة أذني", nameEn: "Aural Thermometer", unit: "حبة" },
  { id: 88, nameAr: "قاطع خواتم", nameEn: "Ring Cutter", unit: "حبة" },
  { id: 89, nameAr: "كشاف فحص + بطاريات", nameEn: "Pen Light + Spare Batteries", unit: "حبة" },
  
  // النقل والتثبيت
  { id: 90, nameAr: "جبيرة شد للكبار", nameEn: "Adult Traction Splint", unit: "حبة" },
  { id: 91, nameAr: "جبيرة شد للصغار", nameEn: "Ped Traction Splint", unit: "حبة" },
  { id: 92, nameAr: "طقم تنبيب رغامي", nameEn: "Intubation Set", unit: "حبة" },
  { id: 93, nameAr: "طقم جبائر فريك باك", nameEn: "Frac Splint Pack", unit: "حبة" },
  { id: 94, nameAr: "طقم تخليص مصاب", nameEn: "KED", unit: "حبة" },
  { id: 95, nameAr: "نقالة سكوب", nameEn: "Scoop Stretcher", unit: "حبة" },
  { id: 96, nameAr: "كرسي درج", nameEn: "Stair Chair", unit: "حبة" },
  { id: 97, nameAr: "نقالة قابلة للطي", nameEn: "Folding Stretcher", unit: "حبة" },
  { id: 98, nameAr: "لوح بلاستيكي طويل للكبار", nameEn: "Adult LBB", unit: "حبة" },
  { id: 99, nameAr: "مثبت رأس مع القاعدة للكبار", nameEn: "Adult CID", unit: "حبة" },
  { id: 100, nameAr: "لوح بلاستيكي طويل للصغار", nameEn: "Ped LBB", unit: "حبة" },
];

// إنشاء طلب جديد
export const createSupplyRequest = mutation({
  args: {
    teamType: v.string(),
    location: v.string(),
    date: v.string(),
    requesterName: v.string(),
    employeeCode: v.string(),
    notes: v.optional(v.string()),
    items: v.array(v.object({
      id: v.number(),
      nameAr: v.string(),
      nameEn: v.string(),
      unit: v.string(),
      quantity: v.number(),
    })),
  },
  handler: async (ctx, args) => {
    const requestId = await ctx.db.insert("supplyRequests", {
      ...args,
      status: "pending",
      createdBy: undefined, // No authentication required
    });
    
    return requestId;
  },
});

// جلب جميع الطلبات
export const getAllRequests = query({
  args: {},
  handler: async (ctx) => {
    const requests = await ctx.db
      .query("supplyRequests")
      .order("desc")
      .collect();
    
    return requests;
  },
});

// جلب الطلبات حسب الحالة
export const getRequestsByStatus = query({
  args: { status: v.string() },
  handler: async (ctx, args) => {
    const requests = await ctx.db
      .query("supplyRequests")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .collect();
    
    return requests;
  },
});

// جلب الطلبات حسب الموقع (للأرشيف)
export const getRequestsByLocation = query({
  args: { location: v.string() },
  handler: async (ctx, args) => {
    const requests = await ctx.db
      .query("supplyRequests")
      .withIndex("by_location", (q) => q.eq("location", args.location))
      .order("desc")
      .collect();
    
    return requests;
  },
});

// جلب طلبات المستخدم الحالي (returns all requests since no auth)
export const getMyRequests = query({
  args: {},
  handler: async (ctx) => {
    const requests = await ctx.db
      .query("supplyRequests")
      .order("desc")
      .collect();
    
    return requests;
  },
});

// الموافقة على طلب
export const approveRequest = mutation({
  args: { requestId: v.id("supplyRequests") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.requestId, {
      status: "approved",
      approvedBy: undefined, // No authentication required
      approvedAt: Date.now(),
    });
  },
});

// رفض طلب
export const rejectRequest = mutation({
  args: { 
    requestId: v.id("supplyRequests"),
    rejectionReason: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.requestId, {
      status: "rejected",
      approvedBy: undefined, // No authentication required
      approvedAt: Date.now(),
      rejectionReason: args.rejectionReason,
    });
  },
});

// جلب طلب واحد
export const getRequest = query({
  args: { requestId: v.id("supplyRequests") },
  handler: async (ctx, args) => {
    const request = await ctx.db.get(args.requestId);
    return request;
  },
});
