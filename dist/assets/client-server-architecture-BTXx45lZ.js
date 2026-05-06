import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(n){const s={blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.hr,{}),`
`,e.jsx(s.p,{children:`title: "Client-Server Architecture"
description: "Understanding how clients and servers communicate over the network"
phase: "phase-1"
order: 3
estimatedReadTime: 10
difficulty: "beginner"
tags: ["architecture", "fundamentals"]
objectives:`}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Understand the client-server model"}),`
`,e.jsx(s.li,{children:"Identify different types of clients"}),`
`,e.jsx(s.li,{children:"Understand server responsibilities"}),`
`,e.jsx(s.li,{children:"Learn about IP addresses, ports, and DNS"}),`
`,e.jsx(s.li,{children:"Understand request-response flow"}),`
`]}),`
`,e.jsx(s.hr,{}),`
`,e.jsx(s.h2,{children:"What is Client-Server Architecture?"}),`
`,e.jsxs(s.p,{children:["Client-server architecture is the foundation of how the web works. It's a distributed application structure that partitions tasks between two distinct roles: ",e.jsx(s.strong,{children:"clients"})," that request services, and ",e.jsx(s.strong,{children:"servers"})," that provide them."]}),`
`,e.jsx(s.p,{children:"Think of it like a restaurant: you (the client) place an order with the kitchen (the server), the kitchen prepares your food, and then delivers it back to your table."}),`
`,e.jsx(s.h2,{children:"The Client"}),`
`,e.jsxs(s.p,{children:["A ",e.jsx(s.strong,{children:"client"})," is any device or application that requests services or resources from a server. Clients initiate communication — servers never send data uninvited."]}),`
`,e.jsx(s.h3,{children:"Types of Clients"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Web Browsers"})," are the most common clients. When you type a URL into Chrome, Firefox, or Safari, the browser acts as the client:"]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`# What your browser sends to a server
GET /index.html HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: text/html,application/xhtml+xml
`})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Mobile Apps"})," also act as clients. When you open Twitter or Instagram, the app sends requests to the backend servers to fetch your timeline, notifications, and messages."]}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"CLI Tools"})," like ",e.jsx(s.code,{children:"curl"})," or ",e.jsx(s.code,{children:"httpie"})," are command-line clients. Developers use them to test APIs:"]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`curl -X GET https://api.example.com/users \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json"
`})}),`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"IoT Devices"}),", smart thermostats, and wearables are increasingly common clients, sending sensor data to servers for processing and storage."]}),`
`,e.jsx(s.h2,{children:"The Server"}),`
`,e.jsxs(s.p,{children:["A ",e.jsx(s.strong,{children:"server"})," is a program or device that listens for incoming requests and responds with data or services. Servers wait passively until a client initiates contact."]}),`
`,e.jsx(s.h3,{children:"What Servers Do"}),`
`,e.jsx(s.p,{children:"Servers have several core responsibilities:"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Listen"})," on a specific port for incoming connections"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Parse"})," and validate incoming requests"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Process"})," the request — query a database, run business logic, etc."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Generate"})," a response with the appropriate data and status code"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Send"})," the response back to the client"]}),`
`]}),`
`,e.jsx(s.p,{children:"Here's what a simple Node.js server looks like:"}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-typescript",children:`import http from "http";

const server = http.createServer((req, res) => {
  console.log(\`Received \${req.method} request for \${req.url}\`);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Hello from the server!" }));
});

server.listen(3000, () => {
  console.log("Server listening on port 3000");
});
`})}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Key Point"}),": Servers are always running, waiting for requests. They don't do anything until a client talks to them."]}),`
`]}),`
`,e.jsx(s.h2,{children:"IP Addresses and Ports"}),`
`,e.jsxs(s.p,{children:["For a client to reach a server, it needs two pieces of information: ",e.jsx(s.strong,{children:"where"})," the server is (IP address) and ",e.jsx(s.strong,{children:"which door"})," to knock on (port)."]}),`
`,e.jsx(s.h3,{children:"IP Addresses"}),`
`,e.jsxs(s.p,{children:["An ",e.jsx(s.strong,{children:"IP address"})," is a unique identifier for a device on a network. It's like a phone number for computers."]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Version"}),e.jsx(s.th,{children:"Format"}),e.jsx(s.th,{children:"Example"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"IPv4"}),e.jsx(s.td,{children:"Four decimal numbers (0-255)"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"142.250.80.46"})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"IPv6"}),e.jsx(s.td,{children:"Eight groups of hex digits"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"2001:4860:4860::8888"})})]})]})]}),`
`,e.jsxs(s.p,{children:["When you type ",e.jsx(s.code,{children:"google.com"})," in your browser, ",e.jsx(s.strong,{children:"DNS (Domain Name System)"})," translates that human-readable name into an IP address."]}),`
`,e.jsx(s.h3,{children:"Ports"}),`
`,e.jsxs(s.p,{children:["A ",e.jsx(s.strong,{children:"port"})," is a logical endpoint for communication. Think of it as an apartment number in a building — the IP address gets you to the building, the port gets you to the right unit."]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Port"}),e.jsx(s.th,{children:"Service"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"80"}),e.jsx(s.td,{children:"HTTP (unencrypted web)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"443"}),e.jsx(s.td,{children:"HTTPS (encrypted web)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"3000"}),e.jsx(s.td,{children:"Common dev server port"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"5432"}),e.jsx(s.td,{children:"PostgreSQL"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"6379"}),e.jsx(s.td,{children:"Redis"})]})]})]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-bash",children:`# Connecting to a specific IP and port
curl http://142.250.80.46:443/api/users

# The :443 is usually implicit for HTTPS
curl https://example.com/api/users
`})}),`
`,e.jsx(s.h2,{children:"The Request-Response Cycle"}),`
`,e.jsx(s.p,{children:"Every interaction between client and server follows the same pattern:"}),`
`,e.jsxs(s.ol,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Client sends request"})," — includes method (GET, POST, etc.), URL, headers, and optional body"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Server receives request"})," — parses it and determines how to handle it"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Server processes"})," — runs logic, queries databases, performs calculations"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Server sends response"})," — includes status code, headers, and response body"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Client receives response"})," — processes the data and updates the UI"]}),`
`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{children:`┌─────────┐                  ┌─────────┐
│  Client │  GET /api/users  │  Server │
│         │ ───────────────► │         │
│         │                  │         │──┐
│         │  HTTP/1.1 200   │         │  │ query
│         │ ◄─────────────── │         │◄─┘
│         │  [{...}, {...}]  │         │
└─────────┘                  └─────────┘
`})}),`
`,e.jsxs(s.blockquote,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Did you know?"})," This entire cycle usually happens in under 200 milliseconds. That's faster than the blink of an eye!"]}),`
`]}),`
`,e.jsx(s.h2,{children:"Client-Server vs Peer-to-Peer"}),`
`,e.jsxs(s.p,{children:["It's worth noting that not all networked applications use client-server architecture. ",e.jsx(s.strong,{children:"Peer-to-Peer (P2P)"})," systems like BitTorrent treat every device as both a client and a server."]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Aspect"}),e.jsx(s.th,{children:"Client-Server"}),e.jsx(s.th,{children:"Peer-to-Peer"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Centralization"}),e.jsx(s.td,{children:"Central server"}),e.jsx(s.td,{children:"No central authority"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Scalability"}),e.jsx(s.td,{children:"Limited by server capacity"}),e.jsx(s.td,{children:"Scales with more peers"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Setup complexity"}),e.jsx(s.td,{children:"Moderate"}),e.jsx(s.td,{children:"High"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"Example"}),e.jsx(s.td,{children:"Web applications"}),e.jsx(s.td,{children:"BitTorrent, Blockchain"})]})]})]}),`
`,e.jsx(s.h2,{children:"Summary"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Clients"})," request resources; ",e.jsx(s.strong,{children:"servers"})," provide them"]}),`
`,e.jsx(s.li,{children:"Clients include browsers, mobile apps, CLI tools, and IoT devices"}),`
`,e.jsxs(s.li,{children:["Servers listen on ",e.jsx(s.strong,{children:"ports"})," and respond to requests from clients"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"IP addresses"})," identify devices; ",e.jsx(s.strong,{children:"ports"})," identify specific services on those devices"]}),`
`,e.jsx(s.li,{children:"DNS translates human-readable domain names into IP addresses"}),`
`,e.jsx(s.li,{children:"Every client-server interaction follows the request-response cycle"}),`
`]})]})}function d(n={}){const{wrapper:s}={...t(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{d as default};
