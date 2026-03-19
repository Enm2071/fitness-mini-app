CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TYPE "BillingInterval" AS ENUM ('MONTHLY', 'YEARLY');

CREATE TABLE "members" (
  "id" TEXT PRIMARY KEY,
  "first_name" TEXT NOT NULL,
  "last_name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "phone" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "plans" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL UNIQUE,
  "description" TEXT,
  "price_cents" INTEGER NOT NULL,
  "billing_interval" "BillingInterval" NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "plans_price_cents_non_negative" CHECK ("price_cents" >= 0)
);

CREATE TABLE "memberships" (
  "id" TEXT PRIMARY KEY,
  "member_id" TEXT NOT NULL REFERENCES "members"("id") ON DELETE CASCADE,
  "plan_id" TEXT NOT NULL REFERENCES "plans"("id") ON DELETE RESTRICT,
  "start_date" DATE NOT NULL,
  "end_date" DATE,
  "cancellation_effective_date" DATE,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "memberships_end_date_after_start_date" CHECK ("end_date" IS NULL OR "end_date" >= "start_date"),
  CONSTRAINT "memberships_cancellation_after_start_date" CHECK (
    "cancellation_effective_date" IS NULL OR "cancellation_effective_date" >= "start_date"
  ),
  CONSTRAINT "memberships_end_date_matches_cancellation" CHECK (
    "end_date" IS NULL
    OR "cancellation_effective_date" IS NULL
    OR "end_date" = "cancellation_effective_date"
  )
);

CREATE TABLE "check_ins" (
  "id" TEXT PRIMARY KEY,
  "member_id" TEXT NOT NULL REFERENCES "members"("id") ON DELETE CASCADE,
  "membership_id" TEXT NOT NULL REFERENCES "memberships"("id") ON DELETE CASCADE,
  "checked_in_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "members_last_name_first_name_idx" ON "members"("last_name", "first_name");
CREATE INDEX "plans_is_active_price_cents_idx" ON "plans"("is_active", "price_cents");
CREATE INDEX "memberships_member_id_start_date_idx" ON "memberships"("member_id", "start_date");
CREATE INDEX "memberships_plan_id_idx" ON "memberships"("plan_id");
CREATE INDEX "check_ins_member_id_checked_in_at_idx" ON "check_ins"("member_id", "checked_in_at" DESC);
CREATE INDEX "check_ins_membership_id_idx" ON "check_ins"("membership_id");

ALTER TABLE "memberships"
  ADD CONSTRAINT "memberships_no_overlap"
  EXCLUDE USING gist (
    "member_id" WITH =,
    daterange("start_date", COALESCE("end_date", 'infinity'::date), '[)') WITH &&
  );
