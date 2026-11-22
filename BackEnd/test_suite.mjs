import { io } from "file:///D:/collab/collab_code/FrontEnd/node_modules/socket.io-client/build/esm/index.js";

const BASE_URL = process.env.PORT ? `http://localhost:${process.env.PORT}` : "http://localhost:3002";

let testUser = {
  firstname: "TestDev",
  email: `tester_${Date.now()}@collabcode.local`,
  password: "password123",
  confirmpassword: "password123"
};

let authToken = "";
let createdProjectId = "";

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion Failed: ${message}`);
  }
  console.log(`  ✓ ${message}`);
}

async function runTests() {
  console.log("=== STARTING COLLABCODE BACKEND INTEGRATION TESTS ===\n");

  // 1. Health Checks
  console.log("1. Testing Server Health Checks...");
  const rootRes = await fetch(`${BASE_URL}/`);
  assert(rootRes.status === 200, "GET / responds with 200");
  const rootText = await rootRes.text();
  assert(rootText.includes("Collab Code main server running"), "GET / response contains welcome text");

  const userBaseRes = await fetch(`${BASE_URL}/users`);
  assert(userBaseRes.status === 200, "GET /users responds with 200");

  // 2. User Registration
  console.log("\n2. Testing User Registration...");
  const regRes = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(testUser)
  });
  assert(regRes.status === 201, `POST /users/register responds with 201 Created (Status: ${regRes.status})`);
  const regData = await regRes.json();
  assert(regData.user && regData.user.email === testUser.email, "Registered user email matches");
  assert(Boolean(regData.token), "Registration returned a JWT token");
  authToken = regData.token;

  // 3. User Login
  console.log("\n3. Testing User Login...");
  const wrongLoginRes = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: testUser.email, password: "wrongpassword" })
  });
  assert(wrongLoginRes.status === 401, "Login with wrong password responds with 401 Unauthorized");

  const loginRes = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: testUser.email, password: testUser.password })
  });
  assert(loginRes.status === 200, "POST /users/login responds with 200 OK");
  const loginData = await loginRes.json();
  assert(Boolean(loginData.token), "Login response returns valid token");
  authToken = loginData.token;

  // 4. Authenticated /users/auth/me
  console.log("\n4. Testing /users/auth/me...");
  const authMeRes = await fetch(`${BASE_URL}/users/auth/me`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });
  assert(authMeRes.status === 200, "GET /users/auth/me responds with 200");
  const authMeData = await authMeRes.json();
  assert(authMeData.user && authMeData.user.email === testUser.email, "Current user email verified");

  // 5. Project Creation
  console.log("\n5. Testing Project Creation...");
  const projectName = `test-project-${Date.now()}`;
  const createProjRes = await fetch(`${BASE_URL}/projects/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${authToken}`
    },
    body: JSON.stringify({
      name: projectName,
      description: "Automated test project for CollabCode"
    })
  });
  assert(createProjRes.status === 201, "POST /projects/create responds with 201");
  const createProjData = await createProjRes.json();
  assert(createProjData.status === "success", "Project created successfully");
  createdProjectId = createProjData.project._id;
  assert(Boolean(createdProjectId), `Created Project ID: ${createdProjectId}`);

  // 6. Fetch All Projects & Get Project By ID
  console.log("\n6. Testing Project Listing & Retrieval...");
  const allProjRes = await fetch(`${BASE_URL}/projects/all`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });
  assert(allProjRes.status === 200, "GET /projects/all responds with 200");
  const allProjects = await allProjRes.json();
  assert(Array.isArray(allProjects.projects || allProjects), "Project list is an array");

  const getProjRes = await fetch(`${BASE_URL}/projects/get-project/${createdProjectId}`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });
  assert(getProjRes.status === 200, `GET /projects/get-project/${createdProjectId} responds with 200`);
  const getProjData = await getProjRes.json();
  assert(getProjData._id === createdProjectId, "Retrieved project ID matches");

  // 7. Update FileTree
  console.log("\n7. Testing FileTree Update...");
  const sampleFileTree = {
    "index.js": {
      file: {
        contents: "console.log('Hello CollabCode from automated test!');"
      }
    }
  };
  const updateTreeRes = await fetch(`${BASE_URL}/projects/update-filetree/${createdProjectId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${authToken}`
    },
    body: JSON.stringify({ fileTree: sampleFileTree })
  });
  assert(updateTreeRes.status === 200, "PUT /projects/update-filetree/:id responds with 200");
  const updatedData = await updateTreeRes.json();
  assert(Boolean(updatedData.project.fileTree["index.js"]), "FileTree updated with index.js");

  // 8. Socket.IO Real-Time Collaboration & AI Assistant
  console.log("\n8. Testing Socket.IO Connection & AI Response...");
  await new Promise((resolve, reject) => {
    const socket = io(BASE_URL, {
      auth: { token: authToken },
      query: { projectId: createdProjectId },
      transports: ["websocket"]
    });

    const timeout = setTimeout(() => {
      socket.disconnect();
      reject(new Error("Socket test timed out after 30 seconds"));
    }, 30000);

    let humanMsgReceived = false;
    let aiMsgReceived = false;

    socket.on("connect", () => {
      console.log("  ✓ Socket connected successfully to room!");
      // Send regular chat message
      socket.emit("project-message", {
        message: "Hello room members from test!",
        sender: { email: testUser.email }
      });
    });

    socket.on("project-message", (data) => {
      const msgStr = typeof data.message === "string" ? data.message : JSON.stringify(data.message);
      console.log(`  -> Received socket message: ${msgStr.slice(0, 80)}...`);

      if (msgStr.includes("Hello room members from test!")) {
        humanMsgReceived = true;
        // Now trigger @ai message
        console.log("  -> Emitting @ai prompt to Socket...");
        socket.emit("project-message", {
          message: "@ai write a 1 line hello world in javascript",
          sender: { email: testUser.email }
        });
      }

      if (data.sender?.email === "AI@ai.com") {
        aiMsgReceived = true;
        console.log("  ✓ Received @ai response from Gemini Assistant!");
        clearTimeout(timeout);
        socket.disconnect();
        resolve();
      }
    });

    socket.on("connect_error", (err) => {
      clearTimeout(timeout);
      reject(new Error(`Socket connection error: ${err.message}`));
    });
  });

  // 9. Clean up test project
  console.log("\n9. Testing Project Deletion Cleanup...");
  const delRes = await fetch(`${BASE_URL}/projects/delete/${createdProjectId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${authToken}` }
  });
  assert(delRes.status === 200, `DELETE /projects/delete/${createdProjectId} responds with 200`);

  console.log("\n=======================================================");
  console.log("ALL COLLABCODE BACKEND AND SOCKET TESTS PASSED! 🎉");
  console.log("=======================================================\n");
}

runTests().catch((err) => {
  console.error("\n❌ TEST FAILED:", err);
  process.exit(1);
});
