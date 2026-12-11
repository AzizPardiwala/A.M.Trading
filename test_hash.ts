import { hashPassword } from "./src/lib/auth";

async function main() {
  const hash = await hashPassword("testpassword123");
  console.log("Hash:", hash);
}

main();
