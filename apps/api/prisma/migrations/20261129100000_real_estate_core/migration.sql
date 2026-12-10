-- =============================================================================
-- Migration: real_estate_core
-- Real Estate Core giai đoạn 1: locations, categories, properties, listings, listing_revisions,
-- moderation_decisions; permission real_estate.listings.moderate.
--
-- Phần 1 do `prisma migrate diff` sinh từ prisma/schema.prisma (so với schema sau identity_auth).
-- Phần 2 viết tay: check constraint, seed category và permission (idempotent), hạn chế Data API, RLS.
--
-- Không có DROP / TRUNCATE / DELETE; không sửa bảng của identity_auth (chỉ thêm khóa ngoại trỏ tới users).
-- Toàn bộ chạy trong một transaction: lỗi ở bất kỳ câu nào sẽ hoàn tác toàn bộ.
-- Áp dụng bằng `prisma migrate deploy` sau khi được review (không dùng db push).
-- =============================================================================

BEGIN;

-- CreateEnum
CREATE TYPE "transaction_type" AS ENUM ('SALE', 'RENT');

-- CreateEnum
CREATE TYPE "location_level" AS ENUM ('PROVINCE', 'DISTRICT', 'WARD');

-- CreateEnum
CREATE TYPE "price_unit" AS ENUM ('TOTAL', 'PER_MONTH');

-- CreateEnum
CREATE TYPE "legal_status" AS ENUM ('PINK_BOOK', 'SALE_CONTRACT', 'PENDING_BOOK', 'OTHER');

-- CreateEnum
CREATE TYPE "direction" AS ENUM ('NORTH', 'NORTH_EAST', 'EAST', 'SOUTH_EAST', 'SOUTH', 'SOUTH_WEST', 'WEST', 'NORTH_WEST');

-- CreateEnum
CREATE TYPE "property_status" AS ENUM ('ACTIVE', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "listing_status" AS ENUM ('DRAFT', 'PENDING_REVIEW', 'CHANGES_REQUESTED', 'REJECTED', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "listing_revision_status" AS ENUM ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED', 'CHANGES_REQUESTED', 'SUPERSEDED');

-- CreateEnum
CREATE TYPE "moderation_decision_type" AS ENUM ('APPROVED', 'REJECTED', 'CHANGES_REQUESTED');

-- CreateEnum
CREATE TYPE "moderation_reason_code" AS ENUM ('INCOMPLETE_INFORMATION', 'INACCURATE_INFORMATION', 'INVALID_LEGAL_DOCUMENTS', 'CONTACT_INFO_IN_CONTENT', 'PROHIBITED_CONTENT', 'DUPLICATE_LISTING', 'PRICE_UNREALISTIC', 'OTHER');

-- CreateTable
CREATE TABLE "locations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "code" VARCHAR(20) NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "level" "location_level" NOT NULL,
    "parent_id" UUID,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "locations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" VARCHAR(80) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "allowed_transaction_types" "transaction_type"[],
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "properties" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "owner_id" UUID NOT NULL,
    "category_id" UUID NOT NULL,
    "location_id" UUID NOT NULL,
    "public_address" VARCHAR(255),
    "full_address" VARCHAR(500),
    "latitude" DECIMAL(9,6),
    "longitude" DECIMAL(9,6),
    "area" DECIMAL(12,2),
    "bedrooms" SMALLINT,
    "bathrooms" SMALLINT,
    "floors" SMALLINT,
    "frontage" DECIMAL(8,2),
    "direction" "direction",
    "legal_status" "legal_status",
    "status" "property_status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "properties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "listings" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "property_id" UUID NOT NULL,
    "member_id" UUID NOT NULL,
    "transaction_type" "transaction_type" NOT NULL,
    "status" "listing_status" NOT NULL DEFAULT 'DRAFT',
    "slug" VARCHAR(160),
    "current_approved_revision_id" UUID,
    "submitted_at" TIMESTAMPTZ(3),
    "published_at" TIMESTAMPTZ(3),
    "rejected_at" TIMESTAMPTZ(3),
    "archived_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "listings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "listing_revisions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "listing_id" UUID NOT NULL,
    "revision_number" INTEGER NOT NULL,
    "status" "listing_revision_status" NOT NULL DEFAULT 'DRAFT',
    "title" VARCHAR(150),
    "description" TEXT,
    "price_amount" BIGINT,
    "price_unit" "price_unit",
    "is_negotiable" BOOLEAN NOT NULL DEFAULT false,
    "category_id" UUID NOT NULL,
    "location_id" UUID NOT NULL,
    "public_address" VARCHAR(255),
    "area" DECIMAL(12,2),
    "bedrooms" SMALLINT,
    "bathrooms" SMALLINT,
    "floors" SMALLINT,
    "frontage" DECIMAL(8,2),
    "direction" "direction",
    "legal_status" "legal_status",
    "full_address" VARCHAR(500),
    "latitude" DECIMAL(9,6),
    "longitude" DECIMAL(9,6),
    "owner_name" VARCHAR(100),
    "owner_phone" VARCHAR(20),
    "viewing_note" VARCHAR(500),
    "note_for_staff" VARCHAR(1000),
    "created_by" UUID NOT NULL,
    "submitted_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "listing_revisions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "moderation_decisions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "revision_id" UUID NOT NULL,
    "moderator_id" UUID NOT NULL,
    "decision" "moderation_decision_type" NOT NULL,
    "reason_code" "moderation_reason_code",
    "checklist" JSONB NOT NULL,
    "internal_note" VARCHAR(2000),
    "member_feedback" VARCHAR(2000),
    "decided_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "moderation_decisions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "locations_code_key" ON "locations"("code");

-- CreateIndex
CREATE INDEX "locations_level_parent_id_idx" ON "locations"("level", "parent_id");

-- CreateIndex
CREATE UNIQUE INDEX "locations_parent_id_slug_key" ON "locations"("parent_id", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE INDEX "categories_is_active_sort_order_idx" ON "categories"("is_active", "sort_order");

-- CreateIndex
CREATE INDEX "properties_owner_id_idx" ON "properties"("owner_id");

-- CreateIndex
CREATE INDEX "properties_category_id_idx" ON "properties"("category_id");

-- CreateIndex
CREATE INDEX "properties_location_id_idx" ON "properties"("location_id");

-- CreateIndex
CREATE UNIQUE INDEX "listings_slug_key" ON "listings"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "listings_current_approved_revision_id_key" ON "listings"("current_approved_revision_id");

-- CreateIndex
CREATE INDEX "listings_member_id_status_idx" ON "listings"("member_id", "status");

-- CreateIndex
CREATE INDEX "listings_status_published_at_idx" ON "listings"("status", "published_at");

-- CreateIndex
CREATE INDEX "listings_property_id_idx" ON "listings"("property_id");

-- CreateIndex
CREATE INDEX "listing_revisions_status_submitted_at_idx" ON "listing_revisions"("status", "submitted_at");

-- CreateIndex
CREATE UNIQUE INDEX "listing_revisions_listing_id_revision_number_key" ON "listing_revisions"("listing_id", "revision_number");

-- CreateIndex
CREATE UNIQUE INDEX "moderation_decisions_revision_id_key" ON "moderation_decisions"("revision_id");

-- CreateIndex
CREATE INDEX "moderation_decisions_moderator_id_decided_at_idx" ON "moderation_decisions"("moderator_id", "decided_at");

-- AddForeignKey
ALTER TABLE "locations" ADD CONSTRAINT "locations_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listings" ADD CONSTRAINT "listings_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listings" ADD CONSTRAINT "listings_member_id_fkey" FOREIGN KEY ("member_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listings" ADD CONSTRAINT "listings_current_approved_revision_id_fkey" FOREIGN KEY ("current_approved_revision_id") REFERENCES "listing_revisions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "moderation_decisions" ADD CONSTRAINT "moderation_decisions_revision_id_fkey" FOREIGN KEY ("revision_id") REFERENCES "listing_revisions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "moderation_decisions" ADD CONSTRAINT "moderation_decisions_moderator_id_fkey" FOREIGN KEY ("moderator_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- =============================================================================
-- Phần 2 — viết tay
-- =============================================================================

-- CheckConstraints: locations
ALTER TABLE "locations" ADD CONSTRAINT "locations_parent_matches_level_chk"
    CHECK (("level" = 'PROVINCE') = ("parent_id" IS NULL));
ALTER TABLE "locations" ADD CONSTRAINT "locations_not_own_parent_chk"
    CHECK ("parent_id" IS NULL OR "parent_id" <> "id");
ALTER TABLE "locations" ADD CONSTRAINT "locations_code_format_chk"
    CHECK ("code" ~ '^[A-Za-z0-9_-]+$');
ALTER TABLE "locations" ADD CONSTRAINT "locations_slug_format_chk"
    CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "locations" ADD CONSTRAINT "locations_name_not_blank_chk"
    CHECK (length(btrim("name")) > 0);

-- CheckConstraints: categories
ALTER TABLE "categories" ADD CONSTRAINT "categories_slug_format_chk"
    CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "categories" ADD CONSTRAINT "categories_name_not_blank_chk"
    CHECK (length(btrim("name")) > 0);
ALTER TABLE "categories" ADD CONSTRAINT "categories_allowed_transaction_types_not_empty_chk"
    CHECK (cardinality("allowed_transaction_types") > 0);

-- CheckConstraints: properties
ALTER TABLE "properties" ADD CONSTRAINT "properties_area_positive_chk"
    CHECK ("area" IS NULL OR "area" > 0);
ALTER TABLE "properties" ADD CONSTRAINT "properties_counts_non_negative_chk"
    CHECK (("bedrooms" IS NULL OR "bedrooms" >= 0) AND ("bathrooms" IS NULL OR "bathrooms" >= 0)
           AND ("floors" IS NULL OR "floors" >= 0));
ALTER TABLE "properties" ADD CONSTRAINT "properties_frontage_positive_chk"
    CHECK ("frontage" IS NULL OR "frontage" > 0);
ALTER TABLE "properties" ADD CONSTRAINT "properties_coordinates_range_chk"
    CHECK (("latitude" IS NULL OR "latitude" BETWEEN -90 AND 90)
           AND ("longitude" IS NULL OR "longitude" BETWEEN -180 AND 180));

-- CheckConstraints: listings
ALTER TABLE "listings" ADD CONSTRAINT "listings_slug_format_chk"
    CHECK ("slug" IS NULL OR "slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "listings" ADD CONSTRAINT "listings_published_has_approved_revision_chk"
    CHECK ("status" <> 'PUBLISHED'
           OR ("current_approved_revision_id" IS NOT NULL AND "slug" IS NOT NULL AND "published_at" IS NOT NULL));
ALTER TABLE "listings" ADD CONSTRAINT "listings_archived_has_timestamp_chk"
    CHECK ("status" <> 'ARCHIVED' OR "archived_at" IS NOT NULL);

-- CheckConstraints: listing_revisions
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_revision_number_positive_chk"
    CHECK ("revision_number" >= 1);
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_price_non_negative_chk"
    CHECK ("price_amount" IS NULL OR "price_amount" >= 0);
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_area_positive_chk"
    CHECK ("area" IS NULL OR "area" > 0);
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_counts_non_negative_chk"
    CHECK (("bedrooms" IS NULL OR "bedrooms" >= 0) AND ("bathrooms" IS NULL OR "bathrooms" >= 0)
           AND ("floors" IS NULL OR "floors" >= 0));
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_frontage_positive_chk"
    CHECK ("frontage" IS NULL OR "frontage" > 0);
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_coordinates_range_chk"
    CHECK (("latitude" IS NULL OR "latitude" BETWEEN -90 AND 90)
           AND ("longitude" IS NULL OR "longitude" BETWEEN -180 AND 180));
-- Revision đã gửi duyệt phải đủ dữ liệu bắt buộc (khớp với kiểm tra trong code: listing-content.ts).
ALTER TABLE "listing_revisions" ADD CONSTRAINT "listing_revisions_submitted_complete_chk"
    CHECK ("status" = 'DRAFT' OR (
        "title" IS NOT NULL AND "description" IS NOT NULL AND "area" IS NOT NULL
        AND "legal_status" IS NOT NULL AND "public_address" IS NOT NULL AND "full_address" IS NOT NULL
        AND "price_unit" IS NOT NULL AND ("price_amount" IS NOT NULL OR "is_negotiable")
        AND "owner_name" IS NOT NULL AND "owner_phone" IS NOT NULL AND "submitted_at" IS NOT NULL));

-- CheckConstraints: moderation_decisions
ALTER TABLE "moderation_decisions" ADD CONSTRAINT "moderation_decisions_checklist_is_array_chk"
    CHECK (jsonb_typeof("checklist") = 'array');
ALTER TABLE "moderation_decisions" ADD CONSTRAINT "moderation_decisions_rejection_has_reason_chk"
    CHECK ("decision" = 'APPROVED' OR ("reason_code" IS NOT NULL AND "member_feedback" IS NOT NULL));

-- SeedData: loại bất động sản. Idempotent theo slug; id do PostgreSQL sinh.
INSERT INTO "categories" ("slug", "name", "allowed_transaction_types", "sort_order", "is_active", "created_at", "updated_at") VALUES
    ('nha-rieng', 'Nhà riêng', ARRAY['SALE', 'RENT']::"transaction_type"[], 10, true, now(), now()),
    ('can-ho',    'Căn hộ',    ARRAY['SALE', 'RENT']::"transaction_type"[], 20, true, now(), now()),
    ('dat-nen',   'Đất nền',   ARRAY['SALE']::"transaction_type"[],         30, true, now(), now()),
    ('biet-thu',  'Biệt thự',  ARRAY['SALE', 'RENT']::"transaction_type"[], 40, true, now(), now())
ON CONFLICT ("slug") DO NOTHING;

-- SeedData: quyền kiểm duyệt tin đăng. Chỉ cấp mặc định cho ADMIN và SUPER_ADMIN;
-- EMPLOYEE/TEAM_LEAD KHÔNG được cấp tự động, chỉ nhận khi được gán rõ ràng (qua role có permission này).
INSERT INTO "permissions" ("code", "name", "description", "created_at", "updated_at") VALUES
    ('real_estate.listings.moderate', 'Kiểm duyệt tin đăng', 'Xem hàng chờ, xem dữ liệu nội bộ và quyết định duyệt/từ chối/yêu cầu sửa.', now(), now())
ON CONFLICT ("code") DO NOTHING;

INSERT INTO "role_permissions" ("role_id", "permission_id")
SELECT r."id", p."id"
FROM "roles" r
JOIN "permissions" p ON p."code" = 'real_estate.listings.moderate'
WHERE r."code" IN ('ADMIN', 'SUPER_ADMIN')
ON CONFLICT DO NOTHING;

-- Supabase: không cho truy cập các bảng mới qua Data API (PostgREST); bỏ qua nếu không có role anon/authenticated.
DO $$
DECLARE
    api_role text;
BEGIN
    FOREACH api_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = api_role) THEN
            EXECUTE format(
                'REVOKE ALL ON TABLE "locations", "categories", "properties", "listings", '
                '"listing_revisions", "moderation_decisions" FROM %I', api_role);
        END IF;
    END LOOP;
END
$$;

-- RLS không kèm policy (giống migration identity_auth): chỉ owner hoặc role có BYPASSRLS truy cập được.
ALTER TABLE "locations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "categories" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "properties" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "listings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "listing_revisions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "moderation_decisions" ENABLE ROW LEVEL SECURITY;

COMMIT;
