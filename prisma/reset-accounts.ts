import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function resetAccounts() {
  console.log('Cleaning up existing accounts from database...');

  // 1. Delete all user accounts
  const deletedUsers = await prisma.userAccount.deleteMany({});
  console.log(`Deleted ${deletedUsers.count} user accounts.`);

  // 2. Reset BusinessProfile to a neutral template
  await prisma.businessProfile.deleteMany({});
  console.log('Reset business profiles.');

  console.log('Database is now clean and ready for new account creations!');
}

resetAccounts()
  .catch((e) => {
    console.error('Error resetting accounts:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
