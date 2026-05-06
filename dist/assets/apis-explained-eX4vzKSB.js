import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(n){const s={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.hr,{}),`
`,e.jsx(s.p,{children:`title: "APIs Explained"
description: "REST, GraphQL, and API design principles"
phase: "phase-1"
order: 4
estimatedReadTime: 15
difficulty: "beginner"
tags: ["api", "rest"]
objectives:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Understand what an API is and why it matters"}),`
`,e.jsx(s.li,{children:"Learn the REST architectural style"}),`
`,e.jsx(s.li,{children:"Understand HTTP methods and status codes"}),`
`,e.jsx(s.li,{children:"Compare REST vs GraphQL vs gRPC"}),`
`,e.jsx(s.li,{children:"Learn API design best practices"}),`
`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{children:"What is an API?"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"API"})," stands for ",e.jsx(s.strong,{children:"Application Programming Interface"}),". In the context of web development, an API is how a server allows clients to interact with its data and functionality."]}),`
`,e.jsxs(s.p,{children:["Think of an API as a ",e.jsx(s.strong,{children:"menu in a restaurant"}),". The menu lists what's available (the endpoints), what you need to order (request format), and what you'll get back (response format). You don't need to know how the kitchen works — you just need to know what's on the menu."]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Simple definition"}),`: An API is a contract that says "if you send me X in format Y, I'll respond with Z."`]}),`
`]}),`
`,e.jsx(s.h2,{children:"Why APIs Matter"}),`
`,e.jsx(s.p,{children:"APIs are the backbone of modern software. They enable:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Frontend-backend separation"})," — your React app talks to a Node.js API"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Third-party integration"})," — PayPal, Stripe, Google Maps all expose APIs"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mobile apps"})," — iOS and Android apps consume the same APIs as web apps"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Microservices"})," — different services communicate via internal APIs"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"AI services"})," — OpenAI, Claude, and others provide APIs for AI capabilities"]}),`
`]}),`
`,e.jsx(s.h2,{children:"REST (Representational State Transfer)"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"REST"})," is the most common architectural style for web APIs. A REST API treats data as ",e.jsx(s.strong,{children:"resources"})," (nouns) that can be accessed and manipulated using standard HTTP methods (verbs)."]}),`
`,e.jsx(s.h3,{children:"REST Principles"}),`
`,e.jsx(s.p,{children:"For an API to be truly RESTful, it should follow these principles:"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Stateless"})," — each request contains all information needed to process it"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Resource-based"})," — URLs identify resources, not actions"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"HTTP methods"})," — GET, POST, PUT, DELETE express the action"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Representation"})," — resources can be returned in JSON, XML, etc."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Uniform interface"})," — consistent URL and response structure"]}),`
`]}),`
`,e.jsx(s.h3,{children:"HTTP Methods"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Method"}),e.jsx(s.th,{children:"Action"}),e.jsx(s.th,{children:"Idempotent"}),e.jsx(s.th,{children:"Example"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"GET"}),e.jsx(s.td,{children:"Read a resource"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"GET /api/users/123"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"POST"}),e.jsx(s.td,{children:"Create a new resource"}),e.jsx(s.td,{children:"✗"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"POST /api/users"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"PUT"}),e.jsx(s.td,{children:"Replace a resource"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"PUT /api/users/123"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"PATCH"}),e.jsx(s.td,{children:"Update part of a resource"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"PATCH /api/users/123"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"DELETE"}),e.jsx(s.td,{children:"Remove a resource"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DELETE /api/users/123"})})]})]})]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Idempotent"})," means making the same request multiple times produces the same result. ",e.jsx(s.code,{children:"DELETE /users/123"})," once or ten times — the user is still deleted."]}),`
`]}),`
`,e.jsx(s.h3,{children:"REST URL Structure"}),`
`,e.jsx(s.p,{children:"Good REST URLs are predictable and resource-focused:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`Base URL: https://api.example.com

GET    /users              → List all users
GET    /users/123          → Get user with ID 123
POST   /users              → Create a new user
PUT    /users/123          → Replace user 123
PATCH  /users/123          → Update user 123
DELETE /users/123          → Delete user 123

GET    /users/123/posts    → Get posts by user 123
POST   /users/123/posts    → Create a post for user 123
`})}),`
`,e.jsx(s.h3,{children:"HTTP Status Codes"}),`
`,e.jsx(s.p,{children:"Status codes tell the client what happened with their request:"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Code"}),e.jsx(s.th,{children:"Meaning"}),e.jsx(s.th,{children:"When to use"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"200"}),e.jsx(s.td,{children:"OK"}),e.jsx(s.td,{children:"Request succeeded"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"201"}),e.jsx(s.td,{children:"Created"}),e.jsx(s.td,{children:"Resource created successfully"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"204"}),e.jsx(s.td,{children:"No Content"}),e.jsx(s.td,{children:"Success, nothing to return"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"400"}),e.jsx(s.td,{children:"Bad Request"}),e.jsx(s.td,{children:"Client sent invalid data"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"401"}),e.jsx(s.td,{children:"Unauthorized"}),e.jsx(s.td,{children:"Not logged in"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"403"}),e.jsx(s.td,{children:"Forbidden"}),e.jsx(s.td,{children:"Logged in, but no permission"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"404"}),e.jsx(s.td,{children:"Not Found"}),e.jsx(s.td,{children:"Resource doesn't exist"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"500"}),e.jsx(s.td,{children:"Internal Server Error"}),e.jsx(s.td,{children:"Something broke on the server"})]})]})]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-typescript",children:`// Express.js REST endpoint example
app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await db.user.findUnique({
      where: { id: req.params.id },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});
`})}),`
`,e.jsx(s.h2,{children:"GraphQL"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"GraphQL"})," is a query language for APIs developed by Facebook. Unlike REST, where the server decides what data to return, GraphQL lets the ",e.jsx(s.strong,{children:"client specify exactly what data it needs"}),"."]}),`
`,e.jsx(s.h3,{children:"REST vs GraphQL"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-graphql",children:`# GraphQL query — client asks for exactly what it needs
query {
  user(id: "123") {
    name
    email
    posts {
      title
      comments {
        content
      }
    }
  }
}
`})}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`# REST would require multiple requests or over-fetching
GET /api/users/123          # gets user data
GET /api/users/123/posts   # gets their posts
GET /api/posts/456/comments # gets comments for each post
`})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Aspect"}),e.jsx(s.th,{children:"REST"}),e.jsx(s.th,{children:"GraphQL"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Data fetching"}),e.jsx(s.td,{children:"Fixed endpoints"}),e.jsx(s.td,{children:"Client-specified queries"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Over-fetching"}),e.jsx(s.td,{children:"Common"}),e.jsx(s.td,{children:"Eliminated"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Under-fetching"}),e.jsx(s.td,{children:"Multiple round trips"}),e.jsx(s.td,{children:"Single query"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Error handling"}),e.jsx(s.td,{children:"HTTP status codes"}),e.jsx(s.td,{children:"Always 200, errors in response body"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Tooling"}),e.jsx(s.td,{children:"Excellent (OpenAPI/Swagger)"}),e.jsx(s.td,{children:"Excellent (GraphiQL)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Learning curve"}),e.jsx(s.td,{children:"Gentle"}),e.jsx(s.td,{children:"Steeper"})]})]})]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"When to use GraphQL"}),": Complex clients that need flexible data fetching, mobile apps with bandwidth concerns, or aggregating multiple data sources."]}),`
`]}),`
`,e.jsx(s.h2,{children:"gRPC"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"gRPC"})," is a high-performance RPC framework by Google. It uses ",e.jsx(s.strong,{children:"Protocol Buffers"})," (binary format) instead of JSON, making it much faster than REST or GraphQL."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-protobuf",children:`// Protocol Buffer definition
syntax = "proto3";

service UserService {
  rpc GetUser(GetUserRequest) returns (User) {}
  rpc CreateUser(CreateUserRequest) returns (User) {}
}

message GetUserRequest {
  string id = 1;
}

message User {
  string id = 1;
  string name = 2;
  string email = 3;
}
`})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Aspect"}),e.jsx(s.th,{children:"REST"}),e.jsx(s.th,{children:"GraphQL"}),e.jsx(s.th,{children:"gRPC"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Data format"}),e.jsx(s.td,{children:"JSON (text)"}),e.jsx(s.td,{children:"JSON (text)"}),e.jsx(s.td,{children:"Protobuf (binary)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Performance"}),e.jsx(s.td,{children:"Baseline"}),e.jsx(s.td,{children:"Similar to REST"}),e.jsx(s.td,{children:"~5-10x faster"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Browser support"}),e.jsx(s.td,{children:"Native"}),e.jsx(s.td,{children:"Native"}),e.jsx(s.td,{children:"Requires gRPC-Web"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Use case"}),e.jsx(s.td,{children:"Public APIs"}),e.jsx(s.td,{children:"Flexible clients"}),e.jsx(s.td,{children:"Microservices"})]})]})]}),`
`,e.jsx(s.h2,{children:"API Design Best Practices"}),`
`,e.jsx(s.h3,{children:"Use Nouns, Not Verbs"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`❌ Bad:  /getUser, /createPost, /deleteComment
✓ Good:  GET /users, POST /posts, DELETE /comments/:id
`})}),`
`,e.jsx(s.h3,{children:"Version Your API"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`❌ No version:  /api/users
✓ Versioned:  /api/v1/users, /api/v2/users
`})}),`
`,e.jsx(s.h3,{children:"Use Proper Status Codes"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-typescript",children:`// ❌ Bad — always returns 200 even on errors
res.json({ error: "Not found" });  // Status is still 200!

// ✓ Good
res.status(404).json({ error: "Not found" });  // Correct status code
`})}),`
`,e.jsx(s.h3,{children:"Provide Meaningful Error Messages"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-json",children:`{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is already registered",
    "details": {
      "field": "email",
      "value": "test@example.com"
    }
  }
}
`})}),`
`,e.jsx(s.h3,{children:"Use Filtering, Sorting, and Pagination"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`GET /api/users?role=admin&sort=-createdAt&page=2&limit=20
`})}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Parameter"}),e.jsx(s.th,{children:"Purpose"}),e.jsx(s.th,{children:"Example"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"?role=admin"})}),e.jsx(s.td,{children:"Filter results"}),e.jsx(s.td,{children:"Only return admins"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"?sort=-createdAt"})}),e.jsx(s.td,{children:"Sort results"}),e.jsxs(s.td,{children:["Newest first (",e.jsx(s.code,{children:"-"})," = descending)"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"?page=2&limit=20"})}),e.jsx(s.td,{children:"Paginate"}),e.jsx(s.td,{children:"Page 2, 20 items per page"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"?fields=name,email"})}),e.jsx(s.td,{children:"Select fields"}),e.jsx(s.td,{children:"Only return name and email"})]})]})]}),`
`,e.jsx(s.h2,{children:"Summary"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"API"})," = Application Programming Interface — a contract between client and server"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"REST"})," uses HTTP methods + resource URLs + JSON responses (most common)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"GraphQL"})," lets clients specify exactly what data they need (flexible, no over-fetching)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"gRPC"})," uses binary Protobuf for high-performance microservice communication"]}),`
`,e.jsx(s.li,{children:"Good API design uses nouns (not verbs), proper status codes, versioning, and pagination"}),`
`,e.jsx(s.li,{children:"Always provide meaningful error messages with appropriate HTTP status codes"}),`
`]})]})}function l(n={}){const{wrapper:s}={...t(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{l as default};
