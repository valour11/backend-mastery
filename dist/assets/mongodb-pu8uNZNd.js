import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function i(s){const n={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "MongoDB & Mongoose"
description: "Document databases and ODM patterns"
phase: "phase-4"
order: 3
estimatedReadTime: 16
difficulty: "intermediate"
tags: ["mongodb", "nosql"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand document database concepts"}),`
`,e.jsx(n.li,{children:"Perform CRUD operations in MongoDB"}),`
`,e.jsx(n.li,{children:"Use Mongoose for schema validation"}),`
`,e.jsx(n.li,{children:"Write aggregation pipelines"}),`
`,e.jsx(n.li,{children:"Know when to choose MongoDB vs SQL"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"What is MongoDB?"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"MongoDB"})," is a document-oriented NoSQL database. Instead of tables and rows, it stores ",e.jsx(n.strong,{children:"documents"})," (JSON-like BSON format) in ",e.jsx(n.strong,{children:"collections"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`SQL (PostgreSQL)              MongoDB
┌──────────────┐             ┌──────────────┐
│ Database     │             │ Database     │
├──────────────┤             ├──────────────┤
│ Table: users │             │ Collection: users │
│ Row          │   →         │ Document     │
│ Row          │             │ Document     │
└──────────────┘             └──────────────┘
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key Difference"}),": SQL = rigid schema, MongoDB = flexible schema."]}),`
`]}),`
`,e.jsx(n.h2,{children:"CRUD with MongoDB Shell"}),`
`,e.jsx(n.h3,{children:"CREATE (Insert)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Insert one document
db.users.insertOne({
  email: "alice@example.com",
  name: "Alice",
  age: 25,
  tags: ["nodejs", "mongodb"]
});

// Insert many
db.posts.insertMany([
  { title: "Hello", content: "...", userId: ObjectId("...") },
  { title: "World", content: "...", userId: ObjectId("...") }
]);
`})}),`
`,e.jsx(n.h3,{children:"READ (Find)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Find all
db.users.find();

// Find with filter
db.users.find({ name: "Alice" });

// Find one
db.users.findOne({ email: "alice@example.com" });

// With projection (specific fields)
db.users.find({}, { name: 1, email: 1, _id: 0 });

// With sorting and limit
db.posts.find().sort({ createdAt: -1 }).limit(10);
`})}),`
`,e.jsx(n.h3,{children:"UPDATE"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Update one
db.users.updateOne(
  { email: "alice@example.com" },
  { $set: { name: "Alice Smith", updatedAt: new Date() } }
);

// Update many
db.posts.updateMany(
  { published: false },
  { $set: { published: true } }
);
`})}),`
`,e.jsx(n.h3,{children:"DELETE"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Delete one
db.users.deleteOne({ email: "alice@example.com" });

// Delete many
db.posts.deleteMany({ published: false });
`})}),`
`,e.jsx(n.h2,{children:"Mongoose ODM"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Mongoose"})," is an ODM (Object Document Mapper) for MongoDB — like an ORM but for NoSQL."]}),`
`,e.jsx(n.h3,{children:"Defining Schemas"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  name: { type: String, required: true },
  age: { type: Number, min: 18, max: 120 },
  tags: [{ type: String }],
  isAdmin: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Virtual field (not stored in DB)
userSchema.virtual("displayName").get(function() {
  return this.name;
});

export const User = mongoose.model("User", userSchema);
`})}),`
`,e.jsx(n.h3,{children:"Using Mongoose Models"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Create
const user = await User.create({
  email: "alice@example.com",
  name: "Alice",
  age: 25
});

// Find
const users = await User.find({ isAdmin: false }).limit(10);
const user = await User.findOne({ email: "alice@example.com" });

// Update
await User.updateOne(
  { email: "alice@example.com" },
  { $set: { name: "Alice Smith" } }
);

// Delete
await User.deleteOne({ email: "alice@example.com" });
`})}),`
`,e.jsx(n.h2,{children:"Aggregation Pipeline"}),`
`,e.jsx(n.p,{children:"MongoDB's powerful way to process documents:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// Get average age by admin status
const result = await User.aggregate([
  { $group: {
    _id: "$isAdmin",
    avgAge: { $avg: "$age" },
    count: { $sum: 1 }
  }},
  { $sort: { _id: 1 } }
]);

// Join with posts (lookup)
const usersWithPosts = await User.aggregate([
  { $lookup: {
    from: "posts",
    localField: "_id",
    foreignField: "userId",
    as: "posts"
  }},
  { $project: {
    name: 1,
    email: 1,
    postCount: { $size: "$posts" }
  }}
]);
`})}),`
`,e.jsx(n.h2,{children:"When to Use MongoDB vs PostgreSQL?"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Use MongoDB When"}),e.jsx(n.th,{children:"Use PostgreSQL When"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Rapid prototyping"}),e.jsx(n.td,{children:"Strong data integrity needed"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Flexible schema required"}),e.jsx(n.td,{children:"Complex relationships"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"JSON-native data"}),e.jsx(n.td,{children:"ACID transactions across tables"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Simple queries"}),e.jsx(n.td,{children:"Complex JOINs needed"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Horizontal scaling priority"}),e.jsx(n.td,{children:"Vertical scaling is fine"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Modern Approach"}),": Many apps use ",e.jsx(n.strong,{children:"both"})," — PostgreSQL for core data, MongoDB for specific use cases (e.g., logs, events)."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"MongoDB"})," = document database, flexible schema"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CRUD"})," uses ",e.jsx(n.code,{children:"insertOne/find/updateOne/deleteOne"})," (and ",e.jsx(n.code,{children:"Many"})," variants)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Mongoose"})," = ODM that adds schemas and validation"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Aggregation pipeline"})," = MongoDB's way of processing/transforming data"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Choose MongoDB"})," for flexibility, ",e.jsx(n.strong,{children:"PostgreSQL"})," for relationships and integrity"]}),`
`]})]})}function a(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{a as default};
