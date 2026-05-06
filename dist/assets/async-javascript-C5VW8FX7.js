import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "Asynchronous JavaScript"
description: "Callbacks, Promises, async/await patterns"
phase: "phase-2"
order: 2
estimatedReadTime: 18
difficulty: "intermediate"
tags: ["javascript", "async"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand the event loop and call stack"}),`
`,e.jsx(n.li,{children:"Work with callbacks and callback hell"}),`
`,e.jsx(n.li,{children:"Master Promises and chaining"}),`
`,e.jsx(n.li,{children:"Use async/await effectively"}),`
`,e.jsx(n.li,{children:"Handle errors in async code"}),`
`,e.jsx(n.li,{children:"Run tasks in parallel with Promise.all"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"Why Async Matters for Backend"}),`
`,e.jsxs(n.p,{children:["Backend servers spend most of their time ",e.jsx(n.strong,{children:"waiting"}),": waiting for database queries, API responses, file I/O, or network requests. JavaScript's asynchronous model makes it efficient at handling these waiting periods."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`Synchronous (blocking):          Asynchronous (non-blocking):
┌─────────────────────┐            ┌─────────────────────┐
│ Query database  │            │ Query database  │
│ ⏳ 200ms wait   │            │ (continues...)    │
│ Process result   │            │ Handle result    │
│ Send response   │            │ Send response   │
└─────────────────────┘            └─────────────────────┘
Total: 200ms+                  Total: ~0ms (starts immediately)
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key Insight"}),": Node.js uses a ",e.jsx(n.strong,{children:"single thread"})," with an event loop. Async code allows that single thread to handle thousands of concurrent connections."]}),`
`]}),`
`,e.jsx(n.h2,{children:"The Event Loop"}),`
`,e.jsx(n.p,{children:"Understanding the event loop helps you reason about when your code runs:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`console.log("1. Start");

setTimeout(() => {
  console.log("4. Timeout (macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (microtask)");
});

console.log("2. End");

// Output:
// 1. Start
// 2. End
// 3. Promise (microtask)
// 4. Timeout (macrotask)
`})}),`
`,e.jsx(n.h3,{children:"Execution Order"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`1. Call Stack (synchronous code)
   ↓
2. Microtask Queue (Promises, queueMicrotask)
   ↓
3. Macrotask Queue (setTimeout, setInterval, I/O)
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Why it matters"}),": Promises execute before setTimeout, even with 0 delay. This affects the order of operations in your server."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Callbacks (The Old Way)"}),`
`,e.jsxs(n.p,{children:["A ",e.jsx(n.strong,{children:"callback"})," is a function passed as an argument to be called later:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Simple callback
function fetchUser(id, callback) {
  setTimeout(() => {
    const user = { id, name: "Alice" };
    callback(null, user); // (error, result) pattern
  }, 100);
}

fetchUser(1, (err, user) => {
  if (err) {
    console.error("Error:", err);
    return;
  }
  console.log("User:", user);
});
`})}),`
`,e.jsx(n.h3,{children:"Callback Hell (Pyramid of Doom)"}),`
`,e.jsx(n.p,{children:"When you need multiple async operations in sequence, callbacks nest deeply:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Callback hell - hard to read, hard to maintain
getUser(1, (err, user) => {
  if (err) return handleError(err);
  
  getPosts(user.id, (err2, posts) => {
    if (err2) return handleError(err2);
    
    getComments(posts[0].id, (err3, comments) => {
      if (err3) return handleError(err3);
      
      console.log("Comments:", comments);
      // ...and it keeps nesting
    });
  });
});
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Problem"}),": Callbacks lead to deeply nested code that's hard to read, maintain, and handle errors in. This is why Promises were introduced."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Promises (The Better Way)"}),`
`,e.jsxs(n.p,{children:["A ",e.jsx(n.strong,{children:"Promise"})," represents a value that may not be available yet. It can be in one of three states:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pending"}),": Initial state"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Fulfilled"}),": Operation completed successfully"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Rejected"}),": Operation failed"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Creating a Promise
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = { id, name: "Alice" };
      if (user) {
        resolve(user);  // ✅ Success
      } else {
        reject(new Error("User not found"));  // ❌ Failure
      }
    }, 100);
  });
}

// Using a Promise
fetchUser(1)
  .then(user => {
    console.log("User:", user);
    return user.id;
  })
  .then(id => {
    console.log("User ID:", id);
  })
  .catch(error => {
    console.error("Error:", error.message);
  })
  .finally(() => {
    console.log("Cleanup (always runs)");
  });
`})}),`
`,e.jsx(n.h3,{children:"Promise Chaining"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Chain multiple async operations
fetchUser(1)
  .then(user => fetchPosts(user.id))
  .then(posts => fetchComments(posts[0].id))
  .then(comments => {
    console.log("Comments:", comments);
  })
  .catch(error => {
    console.error("Something failed:", error);
  });
`})}),`
`,e.jsx(n.h3,{children:"Running in Parallel"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// When operations don't depend on each other
const userPromise = fetchUser(1);
const postsPromise = fetchPosts(1);
const configPromise = loadConfig();

Promise.all([userPromise, postsPromise, configPromise])
  .then(([user, posts, config]) => {
    console.log("All data loaded:", { user, posts, config });
  })
  .catch(error => {
    console.error("One or more operations failed:", error);
  });

// Promise.allSettled - waits for ALL, even if some reject
Promise.allSettled([userPromise, postsPromise])
  .then(results => {
    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        console.log(\`Task \${i} succeeded:\`, result.value);
      } else {
        console.log(\`Task \${i} failed:\`, result.reason);
      }
    });
  });
`})}),`
`,e.jsx(n.h2,{children:"Async/Await (The Modern Way)"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Async/await"})," is syntactic sugar over Promises — it makes async code look synchronous:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Mark function as async
async function getUserData(userId) {
  try {
    // await pauses execution until Promise resolves
    const user = await fetchUser(userId);
    const posts = await fetchPosts(user.id);
    const comments = await fetchComments(posts[0].id);
    
    return { user, posts, comments };
  } catch (error) {
    console.error("Failed to get user data:", error);
    throw error; // Re-throw if you can't handle it here
  }
}

// Usage
getUserData(1)
  .then(data => console.log(data))
  .catch(err => console.error(err));
`})}),`
`,e.jsx(n.h3,{children:"Parallel with Async/Await"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`async function loadDashboard(userId) {
  try {
    // Sequential (slow - 300ms total)
    // const user = await fetchUser(userId);
    // const posts = await fetchPosts(userId);
    
    // Parallel (fast - ~100ms total)
    const [user, posts, config] = await Promise.all([
      fetchUser(userId),
      fetchPosts(userId),
      loadConfig(),
    ]);
    
    return { user, posts, config };
  } catch (error) {
    console.error("Dashboard load failed:", error);
    throw error;
  }
}
`})}),`
`,e.jsx(n.h3,{children:"Error Handling Patterns"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Don't do this - unhandled promise rejection
async function badExample() {
  fetchData(); // Promise result ignored
}

// ✅ Always handle errors
async function goodExample() {
  try {
    const data = await fetchData();
    return data;
  } catch (error) {
    console.error("Failed:", error);
    // Either handle it, re-throw it, or return a default
    return null;
  }
}

// Handling multiple errors individually
async function selectiveHandling() {
  try {
    const user = await fetchUser(1);
    const posts = await fetchPosts(user.id);
    return { user, posts };
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return { user: null, posts: [] };
    }
    throw error; // Re-throw unexpected errors
  }
}
`})}),`
`,e.jsx(n.h2,{children:"Real-World Backend Examples"}),`
`,e.jsx(n.h3,{children:"Database Query with Async/Await"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import db from "./database";

async function getActiveUsers() {
  try {
    const users = await db.query(
      "SELECT * FROM users WHERE status = ?",
      ["active"]
    );
    return users;
  } catch (error) {
    console.error("Database query failed:", error);
    throw new Error("Failed to fetch active users");
  }
}
`})}),`
`,e.jsx(n.h3,{children:"API Request with Fetch"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`async function fetchGitHubUser(username) {
  try {
    const response = await fetch(
      \`https://api.github.com/users/\${username}\`
    );
    
    if (!response.ok) {
      throw new Error(\`GitHub API error: \${response.status}\`);
    }
    
    const user = await response.json();
    return user;
  } catch (error) {
    console.error("GitHub fetch failed:", error.message);
    throw error;
  }
}
`})}),`
`,e.jsx(n.h3,{children:"Sequential vs Parallel Processing"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// ❌ Sequential - slow (300ms)
async function processSequentially(userIds) {
  const results = [];
  for (const id of userIds) {
    const user = await fetchUser(id); // Waits for each!
    results.push(user);
  }
  return results;
}

// ✅ Parallel - fast (~100ms)
async function processInParallel(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  return await Promise.all(promises);
}
`})}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["JavaScript is ",e.jsx(n.strong,{children:"single-threaded"})," — the event loop handles async operations"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Callbacks"}),' are the old way — avoid "callback hell"']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Promises"})," allow chaining with ",e.jsx(n.code,{children:".then()"}),", ",e.jsx(n.code,{children:".catch()"}),", ",e.jsx(n.code,{children:".finally()"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Async/await"})," is the modern standard — makes async code read like sync code"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Promise.all()"})," runs independent operations in parallel"]}),`
`,e.jsxs(n.li,{children:["Always ",e.jsx(n.strong,{children:"handle errors"})," in async code with ",e.jsx(n.code,{children:"try...catch"})," or ",e.jsx(n.code,{children:".catch()"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Microtasks"})," (Promises) run before ",e.jsx(n.strong,{children:"macrotasks"})," (setTimeout, I/O)"]}),`
`]})]})}function c(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{c as default};
