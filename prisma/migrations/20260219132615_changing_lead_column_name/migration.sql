/*
  Warnings:

  - You are about to drop the column `sumarry` on the `Lead` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Lead" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "customer_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "score" INTEGER,
    "intent" TEXT,
    "summary" TEXT,
    "reply_draft" TEXT,
    "tags" TEXT
);
INSERT INTO "new_Lead" ("city", "customer_name", "email", "id", "intent", "message", "reply_draft", "score", "source", "state", "status", "tags") SELECT "city", "customer_name", "email", "id", "intent", "message", "reply_draft", "score", "source", "state", "status", "tags" FROM "Lead";
DROP TABLE "Lead";
ALTER TABLE "new_Lead" RENAME TO "Lead";
CREATE UNIQUE INDEX "Lead_email_key" ON "Lead"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
