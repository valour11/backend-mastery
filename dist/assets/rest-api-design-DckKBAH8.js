import{j as e}from"./index-D3zHALln.js";import{u as d}from"./index-D4SotiqN.js";function r(n){const s={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.hr,{}),`
`,e.jsx(s.p,{children:`title: "RESTful API Design"
description: "Best practices for building REST APIs"
phase: "phase-3"
order: 3
estimatedReadTime: 20
difficulty: "intermediate"
tags: ["api", "rest", "design"]
objectives:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Understand REST constraints and principles"}),`
`,e.jsx(s.li,{children:"Design resource-oriented URLs"}),`
`,e.jsx(s.li,{children:"Choose correct HTTP methods"}),`
`,e.jsx(s.li,{children:"Use appropriate status codes"}),`
`,e.jsx(s.li,{children:"Implement filtering, sorting, and pagination"}),`
`,e.jsx(s.li,{children:"Version your API"}),`
`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{children:'What Makes an API "RESTful"?'}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"REST"})," (Representational State Transfer) is an architectural style with specific constraints:"]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Constraint"}),e.jsx(s.th,{children:"What it means"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Client-Server"})}),e.jsx(s.td,{children:"Separation of concerns"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Stateless"})}),e.jsx(s.td,{children:"Each request contains all needed info"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Cacheable"})}),e.jsx(s.td,{children:"Responses define cacheability"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Uniform Interface"})}),e.jsx(s.td,{children:"Consistent resource identification"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Layered System"})}),e.jsx(s.td,{children:"Can have intermediaries"})]}),e.jsxs(s.tr,{children:[e.jsxs(s.td,{children:[e.jsx(s.strong,{children:"Code on Demand"})," (optional)"]}),e.jsx(s.td,{children:"Server can send executable code"})]})]})]}),`
`,e.jsx(s.h2,{children:"Resource-Oriented URLs"}),`
`,e.jsxs(s.p,{children:["In REST, ",e.jsx(s.strong,{children:"everything is a resource"}),". URLs should identify resources, not actions."]}),`
`,e.jsx(s.h3,{children:"Good vs Bad URL Design"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"❌ Bad (action-based)"}),e.jsx(s.th,{children:"✓ Good (resource-based)"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/getUser?id=123"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"/users/123"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/createPost"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"POST /posts"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/deleteUser?=456"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DELETE /users/456"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/updatePost?id=789"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"PUT /posts/789"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"/getUsers"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"GET /users"})})]})]})]}),`
`,e.jsx(s.h3,{children:"Nested Resources"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`# A user's posts
GET /users/123/posts

# A specific post's comments
GET /posts/456/comments

# Add a comment to a post
POST /posts/456/comments
`})}),`
`,e.jsx(s.h2,{children:"HTTP Methods (Verbs)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Method"}),e.jsx(s.th,{children:"Action"}),e.jsx(s.th,{children:"Idempotent"}),e.jsx(s.th,{children:"Safe"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"GET"}),e.jsx(s.td,{children:"Read"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:"✓"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"POST"}),e.jsx(s.td,{children:"Create"}),e.jsx(s.td,{children:"✗"}),e.jsx(s.td,{children:"✗"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"PUT"}),e.jsx(s.td,{children:"Replace"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:"✗"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"PATCH"}),e.jsx(s.td,{children:"Update"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:"✗"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"DELETE"}),e.jsx(s.td,{children:"Delete"}),e.jsx(s.td,{children:"✓"}),e.jsx(s.td,{children:"✗"})]})]})]}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Idempotent"}),`: Calling it multiple times has the same effect as calling it once.
`,e.jsx(s.strong,{children:"Safe"}),": Doesn't modify resources (read-only)."]}),`
`]}),`
`,e.jsx(s.h2,{children:"HTTP Status Codes"}),`
`,e.jsx(s.h3,{children:"Success Codes"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Code"}),e.jsx(s.th,{children:"Message"}),e.jsx(s.th,{children:"When to use"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"200"}),e.jsx(s.td,{children:"OK"}),e.jsx(s.td,{children:"General success"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"201"}),e.jsx(s.td,{children:"Created"}),e.jsx(s.td,{children:"Resource created successfully"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"204"}),e.jsx(s.td,{children:"No Content"}),e.jsx(s.td,{children:"Success, nothing to return"})]})]})]}),`
`,e.jsx(s.h3,{children:"Client Error Codes"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Code"}),e.jsx(s.th,{children:"Message"}),e.jsx(s.th,{children:"When to use"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"400"}),e.jsx(s.td,{children:"Bad Request"}),e.jsx(s.td,{children:"Invalid request data"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"401"}),e.jsx(s.td,{children:"Unauthorized"}),e.jsx(s.td,{children:"Not authenticated"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"403"}),e.jsx(s.td,{children:"Forbidden"}),e.jsx(s.td,{children:"Not authorized"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"404"}),e.jsx(s.td,{children:"Not Found"}),e.jsx(s.td,{children:"Resource doesn't exist"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"409"}),e.jsx(s.td,{children:"Conflict"}),e.jsx(s.td,{children:"Resource conflict (e.g., duplicate)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"422"}),e.jsx(s.td,{children:"Unprocessable Entity"}),e.jsx(s.td,{children:"Validation failed"})]})]})]}),`
`,e.jsx(s.h3,{children:"Server Error Codes"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Code"}),e.jsx(s.th,{children:"Message"}),e.jsx(s.th,{children:"When to use"})]})}),e.jsx(s.tbody,{children:e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"500"}),e.jsx(s.td,{children:"Internal Server Error"}),e.jsx(s.td,{children:"Unexpected server error"})]})})]}),`
`,e.jsx(s.h2,{children:"Filtering, Sorting, Pagination"}),`
`,e.jsx(s.h3,{children:"Query Parameters"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// GET /api/users?role=admin&sort=-createdAt&page=2&limit=20

app.get("/api/users", (req, res) => {
  const { role, sort, page = 1, limit = 10 } = req.query;

  // Build query...
  let users = /* fetch users */;

  // Filter
  if (role) {
    users = users.filter(u => u.role === role);
  }

  // Sort
  if (sort) {
    const field = sort.startsWith("-") ? sort.slice(1) : sort;
    const direction = sort.startsWith("-") ? -1 : 1;
    users.sort((a, b) => direction * (a[field] - b[field]));
  }

  // Paginate
  const start = (page - 1) * limit;
  const paginated = users.slice(start, start + limit);

  res.json({
    data: paginated,
    page: Number(page),
    limit: Number(limit),
    total: users.length,
  });
});
`})}),`
`,e.jsx(s.h2,{children:"API Versioning"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// Option 1: URL versioning (most common)
app.use("/api/v1", v1Router);
app.use("/api/v2", v2Router);

// Option 2: Header versioning
const version = req.headers["accept-version"] || "v1";
`})}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Recommendation"}),": Use URL versioning (",e.jsx(s.code,{children:"/api/v1/..."}),") — it's the most visible and debuggable approach."]}),`
`]}),`
`,e.jsx(s.h2,{children:"Response Format"}),`
`,e.jsx(s.p,{children:"Consistent response format makes your API predictable:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-javascript",children:`// Success response
{
  "data": { "id": 123, "name": "Alice" },
  "meta": { "timestamp": "2024-05-06T12:00:00Z" }
}

// Error response
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is already registered",
    "details": { "field": "email" }
  }
}
`})}),`
`,e.jsx(s.h2,{children:"Summary"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"REST"})," uses resource-based URLs (nouns), not action-based (verbs)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"HTTP methods"})," map to CRUD: GET=Read, POST=Create, PUT/PATCH=Update, DELETE=Delete"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Status codes"})," communicate what happened (2xx=success, 4xx=client error, 5xx=server error)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Query params"})," handle filtering (",e.jsx(s.code,{children:"?role=admin"}),"), sorting (",e.jsx(s.code,{children:"?sort=-name"}),"), pagination (",e.jsx(s.code,{children:"?page=2"}),")"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Version your API"})," from day one with ",e.jsx(s.code,{children:"/api/v1/"})," prefix"]}),`
`]})]})}function c(n={}){const{wrapper:s}={...d(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{c as default};
