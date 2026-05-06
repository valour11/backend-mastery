import{j as e}from"./index-D3zHALln.js";import{u as l}from"./index-D4SotiqN.js";function o(s){const n={code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...l(),...s.components},{Callout:r,CodeBlock:i}=n;return r||t("Callout"),i||t("CodeBlock"),e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "How the Web Works"
description: "HTTP, DNS, browsers, and request-response cycle"
phase: "phase-1"
order: 2
estimatedReadTime: 12
difficulty: "beginner"
tags: ["fundamentals", "http"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand the HTTP request-response cycle"}),`
`,e.jsx(n.li,{children:"Explain how DNS resolves domain names"}),`
`,e.jsx(n.li,{children:"Describe what happens when you type a URL"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"The Request-Response Cycle"}),`
`,e.jsx(n.p,{children:"Every time you visit a website, a series of events happens in milliseconds. Understanding this cycle is fundamental to backend development."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`Browser                  Server
  │                       │
  │── GET / HTTP/1.1 ──►│
  │                       │── query database
  │                       │── render HTML
  │◄── HTTP/1.1 200 ───│
  │◄── <html>... ──────│
  │                       │
`})}),`
`,e.jsx(n.h2,{children:"What Happens When You Type a URL"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"DNS Resolution"})," — Browser looks up ",e.jsx(n.code,{children:"example.com"})," → ",e.jsx(n.code,{children:"93.184.216.34"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"TCP Connection"})," — Browser opens connection to server on port 443 (HTTPS)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"TLS Handshake"})," — Secure connection established"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"HTTP Request"})," — Browser sends ",e.jsx(n.code,{children:"GET / HTTP/1.1"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Server Processing"})," — Server handles request, queries database"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"HTTP Response"})," — Server returns HTML, CSS, JS"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Browser Rendering"})," — Browser parses and displays the page"]}),`
`]}),`
`,e.jsx(n.h2,{children:"DNS Resolution"}),`
`,e.jsxs(n.p,{children:["When you type ",e.jsx("code",{children:"example.com"}),", your browser needs to find the server's IP address. This is done through ",e.jsx(n.strong,{children:"DNS (Domain Name System)"}),"."]}),`
`,e.jsx(r,{type:"tip",title:"Did you know?",children:e.jsx(n.p,{children:'DNS is often called the "phonebook of the internet" — it translates human-readable domain names into machine-readable IP addresses.'})}),`
`,e.jsx(n.h3,{children:"DNS Lookup Steps"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Browser cache"})," — Check if IP is already cached"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"OS cache"})," — Ask the operating system"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Router cache"})," — Check the local router"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"ISP DNS server"})," — Query the Internet Service Provider"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Root/TLD/Authoritative"})," — Walk the DNS hierarchy"]}),`
`]}),`
`,e.jsx(n.h2,{children:"HTTP in Action"}),`
`,e.jsx(n.p,{children:"Here's what an actual HTTP exchange looks like:"}),`
`,e.jsx(i,{language:"bash",terminal:!0,code:`curl -v https://api.example.com/users

> GET /users HTTP/1.1
> Host: api.example.com
>
< HTTP/1.1 200 OK
< Content-Type: application/json
<
< [{"id": 1, "name": "Alice"}]`}),`
`,e.jsx(n.h2,{children:"Summary"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The ",e.jsx(n.strong,{children:"request-response cycle"})," is the foundation of web communication"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"DNS"})," translates domain names to IP addresses"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"HTTP"})," defines how requests and responses are formatted"]}),`
`,e.jsx(n.li,{children:"**Every page load involves: DNS → TCP → TLS → HTTP → Processing → Response"}),`
`]})]})}function h(s={}){const{wrapper:n}={...l(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(o,{...s})}):o(s)}function t(s,n){throw new Error("Expected component `"+s+"` to be defined: you likely forgot to import, pass, or provide it.")}export{h as default};
