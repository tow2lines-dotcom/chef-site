import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  supplyRequests: defineTable({
    // معلومات الطلب الأساسية
    teamType: v.string(), // BLS / ALS
    location: v.string(), // رمز الفرقة الإسعافية
    date: v.string(),
    requesterName: v.string(),
    employeeCode: v.string(),
    notes: v.optional(v.string()),
    
    // حالة الطلب
    status: v.string(), // "pending", "approved", "rejected"
    
    // الأصناف المطلوبة
    items: v.array(v.object({
      id: v.number(),
      nameAr: v.string(),
      nameEn: v.string(),
      unit: v.string(),
      quantity: v.number(),
    })),
    
    // معلومات الموافقة
    approvedBy: v.optional(v.id("users")),
    approvedAt: v.optional(v.number()),
    rejectionReason: v.optional(v.string()),
    
    // معرف المستخدم الذي أنشأ الطلب
    createdBy: v.optional(v.id("users")),
  })
    .index("by_status", ["status"])
    .index("by_location", ["location"])
    .index("by_created_by", ["createdBy"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
