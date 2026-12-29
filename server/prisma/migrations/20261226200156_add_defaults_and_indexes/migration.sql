-- AlterTable
ALTER TABLE "Application" ALTER COLUMN "stage" SET DEFAULT 'applied';

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "Application_userId_stage_idx" ON "Application"("userId", "stage");
