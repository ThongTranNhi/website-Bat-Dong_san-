-- =============================================================================
-- Migration: crm_leads
-- CRM giai đoạn 1: contacts, leads (yêu cầu tư vấn từ form công khai); permission crm.leads.read.
--
-- Phần 1 do `prisma migrate diff` sinh từ prisma/schema.prisma (so với schema sau real_estate_core).
-- Phần 2 viết tay: check constraint, seed permission (idempotent), hạn chế Data API, RLS.
--
-- Không có DROP / TRUNCATE / DELETE; không sửa bảng cũ (chỉ thêm khóa ngoại leads → listings).
-- Toàn bộ chạy trong một transaction: lỗi ở bất kỳ câu nào sẽ hoàn tác toàn bộ.
-- Áp dụng bằng `prisma migrate deploy` sau khi được review (không dùng db push).
-- =============================================================================

BEGIN;
-- CreateEnum
CREATE TYPE "lead_source" AS ENUM ('CONSULTATION', 'VIEWING_REQUEST', 'PRICE_LIST');

-- CreateEnum
CREATE TYPE "lead_status" AS ENUM ('NEW', 'ASSIGNED', 'CONTACTED', 'QUALIFIED', 'VIEWING_SCHEDULED', 'NEGOTIATING', 'WON', 'LOST');

-- CreateTable
CREATE TABLE "contacts" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "full_name" VARCHAR(100) NOT NULL,
    "phone" VARCHAR(15) NOT NULL,
    "email" VARCHAR(254),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "contacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "leads" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "contact_id" UUID NOT NULL,
    "source" "lead_source" NOT NULL,
    "status" "lead_status" NOT NULL DEFAULT 'NEW',
    "listing_id" UUID,
    "interest" VARCHAR(255),
    "preferred_schedule" VARCHAR(120),
    "message" VARCHAR(2000),
    "page_path" VARCHAR(300),
    "consent_version" VARCHAR(20) NOT NULL,
    "consented_at" TIMESTAMPTZ(3) NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "contacts_phone_key" ON "contacts"("phone");

-- CreateIndex
CREATE INDEX "leads_status_created_at_idx" ON "leads"("status", "created_at");

-- CreateIndex
CREATE INDEX "leads_contact_id_created_at_idx" ON "leads"("contact_id", "created_at");

-- CreateIndex
CREATE INDEX "leads_listing_id_idx" ON "leads"("listing_id");

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- =============================================================================
-- Phần 2 — viết tay
-- =============================================================================

-- CheckConstraints: contacts (số điện thoại đã chuẩn hóa về dạng 0xxxxxxxxx ở backend)
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_phone_format_chk"
    CHECK ("phone" ~ '^0[0-9]{9,10}$');
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_full_name_not_blank_chk"
    CHECK (length(btrim("full_name")) > 0);
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_email_lowercase_chk"
    CHECK ("email" IS NULL OR "email" = lower("email"));

-- CheckConstraints: leads
ALTER TABLE "leads" ADD CONSTRAINT "leads_consent_version_not_blank_chk"
    CHECK (length(btrim("consent_version")) > 0);

-- SeedData: quyền xem Lead. Chỉ cấp mặc định cho ADMIN và SUPER_ADMIN;
-- EMPLOYEE/TEAM_LEAD chỉ nhận khi được gán rõ ràng (BR-008).
INSERT INTO "permissions" ("code", "name", "description", "created_at", "updated_at") VALUES
    ('crm.leads.read', 'Xem yêu cầu tư vấn', 'Xem danh sách Lead và thông tin liên hệ của khách gửi từ website.', now(), now())
ON CONFLICT ("code") DO NOTHING;

INSERT INTO "role_permissions" ("role_id", "permission_id")
SELECT r."id", p."id"
FROM "roles" r
JOIN "permissions" p ON p."code" = 'crm.leads.read'
WHERE r."code" IN ('ADMIN', 'SUPER_ADMIN')
ON CONFLICT DO NOTHING;

-- Supabase: không cho truy cập các bảng mới qua Data API (PostgREST); bỏ qua nếu không có role anon/authenticated.
DO $$
DECLARE
    api_role text;
BEGIN
    FOREACH api_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = api_role) THEN
            EXECUTE format('REVOKE ALL ON TABLE "contacts", "leads" FROM %I', api_role);
        END IF;
    END LOOP;
END
$$;

-- RLS không kèm policy (giống các migration trước): chỉ owner hoặc role có BYPASSRLS truy cập được.
ALTER TABLE "contacts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "leads" ENABLE ROW LEVEL SECURITY;

COMMIT;
