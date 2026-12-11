async function testLogin() {
  console.log("Testing login API...");
  
  // Test invalid login
  console.log("\n1. Testing invalid login...");
  const invalidRes = await fetch("http://localhost:3000/api/admin/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "wrong@test.com", password: "wrong" }),
    credentials: "include"
  });
  const invalidData = await invalidRes.json();
  console.log("Status:", invalidRes.status);
  console.log("Response:", JSON.stringify(invalidData));
  
  // Test valid login
  console.log("\n2. Testing valid login...");
  const validRes = await fetch("http://localhost:3000/api/admin/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@test.com", password: "testpassword123" }),
    credentials: "include"
  });
  const validData = await validRes.json();
  console.log("Status:", validRes.status);
  console.log("Response:", JSON.stringify(validData));
  console.log("Cookies:", validRes.headers.get("set-cookie"));
  
  // Test /me endpoint
  console.log("\n3. Testing /me endpoint...");
  const meRes = await fetch("http://localhost:3000/api/admin/auth/me", {
    credentials: "include"
  });
  const meData = await meRes.json();
  console.log("Status:", meRes.status);
  console.log("Response:", JSON.stringify(meData));
  
  // Test logout
  console.log("\n4. Testing logout...");
  const logoutRes = await fetch("http://localhost:3000/api/admin/auth/logout", {
    method: "POST",
    credentials: "include"
  });
  const logoutData = await logoutRes.json();
  console.log("Status:", logoutRes.status);
  console.log("Response:", JSON.stringify(logoutData));
  console.log("Cookies:", logoutRes.headers.get("set-cookie"));
  
  // Test /me after logout
  console.log("\n5. Testing /me after logout...");
  const meAfterRes = await fetch("http://localhost:3000/api/admin/auth/me", {
    credentials: "include"
  });
  const meAfterData = await meAfterRes.json();
  console.log("Status:", meAfterRes.status);
  console.log("Response:", JSON.stringify(meAfterData));
}

async function main() {
  await testLogin();
}

main();
