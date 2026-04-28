-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "isOnline" BOOLEAN NOT NULL DEFAULT false,
    "scope" TEXT,
    "expires" DATETIME,
    "accessToken" TEXT NOT NULL,
    "userId" BIGINT,
    "firstName" TEXT,
    "lastName" TEXT,
    "email" TEXT,
    "accountOwner" BOOLEAN NOT NULL DEFAULT false,
    "locale" TEXT,
    "collaborator" BOOLEAN DEFAULT false,
    "emailVerified" BOOLEAN DEFAULT false
);

-- CreateTable
CREATE TABLE "Shop" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "domain" TEXT NOT NULL,
    "installedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "uninstalledAt" DATETIME,
    "buttonLabel" TEXT NOT NULL DEFAULT 'Save for later',
    "buttonStyle" TEXT NOT NULL DEFAULT 'outline',
    "rewardCopy" TEXT
);

-- CreateTable
CREATE TABLE "SavedItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shopDomain" TEXT NOT NULL,
    "customerKey" TEXT NOT NULL,
    "customerEmail" TEXT,
    "productId" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "productTitle" TEXT NOT NULL,
    "productImage" TEXT,
    "productPrice" REAL,
    "productUrl" TEXT NOT NULL,
    "savedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recoveredAt" DATETIME,
    "recoveredOrderId" TEXT,
    "removedAt" DATETIME,
    CONSTRAINT "SavedItem_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop" ("domain") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SaveEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shopDomain" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "customerKey" TEXT NOT NULL,
    "variantId" TEXT,
    "orderId" TEXT,
    "amount" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SaveEvent_shopDomain_fkey" FOREIGN KEY ("shopDomain") REFERENCES "Shop" ("domain") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Shop_domain_key" ON "Shop"("domain");

-- CreateIndex
CREATE INDEX "SavedItem_shopDomain_savedAt_idx" ON "SavedItem"("shopDomain", "savedAt");

-- CreateIndex
CREATE INDEX "SavedItem_shopDomain_recoveredAt_idx" ON "SavedItem"("shopDomain", "recoveredAt");

-- CreateIndex
CREATE UNIQUE INDEX "SavedItem_shopDomain_customerKey_variantId_key" ON "SavedItem"("shopDomain", "customerKey", "variantId");

-- CreateIndex
CREATE INDEX "SaveEvent_shopDomain_createdAt_idx" ON "SaveEvent"("shopDomain", "createdAt");

-- CreateIndex
CREATE INDEX "SaveEvent_shopDomain_kind_createdAt_idx" ON "SaveEvent"("shopDomain", "kind", "createdAt");
