import { db } from "../src/prisma/db";

async function main() {
  const user = await db.orm.public.User.create({
    name: "Test User",
    email: `test+${Date.now()}@example.com`,
    passwordHash: "not-a-real-hash",
  });
  console.log("Created:", user);

  const users = await db.orm.public.User.select("id", "email", "name").all();
  console.log("All users:", users);

  await db.orm.public.User.where({ id: user.id }).delete();
  console.log("Test user deleted");

  process.exit(0);
}

main();
