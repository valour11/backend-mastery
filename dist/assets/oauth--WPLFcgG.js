import{j as e}from"./index-D3zHALln.js";import{u as t}from"./index-D4SotiqN.js";function r(s){const n={a:"a",blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:`title: "OAuth & Social Auth"
description: "Google, GitHub, and third-party authentication"
phase: "phase-5"
order: 3
estimatedReadTime: 18
difficulty: "advanced"
tags: ["oauth", "social-auth"]
objectives:`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Understand OAuth 2.0 flows"}),`
`,e.jsx(n.li,{children:"Implement Google OAuth with Passport.js"}),`
`,e.jsx(n.li,{children:"Handle callbacks and profile data"}),`
`,e.jsx(n.li,{children:"Secure OAuth routes"}),`
`,e.jsx(n.li,{children:"Manage OAuth sessions"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.h2,{children:"What is OAuth 2.0?"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"OAuth 2.0"})," lets users login with third-party providers (Google, GitHub, etc.) without sharing their password."]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Key Concept"}),": Your app gets an ",e.jsx(n.strong,{children:"access token"})," to act on behalf of the user — but never sees their password."]}),`
`]}),`
`,e.jsx(n.h2,{children:"OAuth Flows"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Flow"}),e.jsx(n.th,{children:"Use When"}),e.jsx(n.th,{children:"Example"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Authorization Code"})}),e.jsx(n.td,{children:"Server-side apps (most common)"}),e.jsx(n.td,{children:"Google Login"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Implicit"})}),e.jsx(n.td,{children:"SPAs (deprecated — use Authorization Code instead)"}),e.jsx(n.td,{children:"Old SPAs"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Client Credentials"})}),e.jsx(n.td,{children:"Server-to-server (no user)"}),e.jsx(n.td,{children:"Microservices"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Password Grant"})}),e.jsx(n.td,{children:"First-party mobile apps (deprecated)"}),e.jsx(n.td,{children:"Native apps"})]})]})]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Use Authorization Code Flow"})," for almost everything today."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Authorization Code Flow (with PKCE)"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`┌─────────┐ 1. Click "Login with Google" ┌──────────┐
│  User   │ ───────────────────────────────▶│  Your    │
│         │                                   │  App     │
└─────────┘                                   └──────────┘
                                                     │
                                                     ▼
                                            ┌──────────┐
                                            │  Google   │
                                            │  (OAuth    │
                                            │  Server)  │
                                            └──────────┘
    2. Redirect to Google for authorization
┌─────────┐  GET accounts.google.com/o/oauth2/v2/auth ┌──────────┐
│  User   │ ───────────────────────────────────▶│  Google   │
│         │◀─── Redirect back with code ─────────│  Server   │
└─────────┘                                   └──────────┘
    3. Exchange code for tokens (server-to-server)
┌──────────┐  POST oauth2.googleapis.com/token  ┌──────────┐
│  Your    │ ───────────────────────────▶│  Google   │
│  App     │◀─── { access_token, id_token } ───│  Server   │
└──────────┘                                   └──────────┘
`})}),`
`,e.jsx(n.h2,{children:"Implementing with Passport.js"}),`
`,e.jsx(n.h3,{children:"Installation:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm install passport passport-google-oauth20 express-session
`})}),`
`,e.jsx(n.h3,{children:"Setup:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import session from "express-session";

// Session middleware (required for Passport)
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Configure Google Strategy
passport.use(new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    // This runs after Google authenticates the user
    try {
      let user = await db.findUserByGoogleId(profile.id);
      
      if (!user) {
        // First time: create user
        user = await db.createUser({
          googleId: profile.id,
          email: profile.emails[0].value,
          name: profile.displayName,
        });
      }
      
      return done(null, user);  // Attach user to req.user
    } catch (err) {
      return done(err);
    }
  }
));

// Serialize user (what to store in session)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user (get user from session)
passport.deserializeUser(async (id, done) => {
  const user = await db.findUserById(id);
  done(null, user);
});
`})}),`
`,e.jsx(n.h3,{children:"Routes:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-javascript",children:`// 1. Initiate OAuth flow
app.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// 2. Callback (Google redirects here)
app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => {
    // Success! User is attached to req.user
    res.redirect("/dashboard");
  }
);

// Logout
app.get("/logout", (req, res) => {
  req.logout((err) => {
    res.redirect("/");
  });
});

// Protected route
app.get("/dashboard", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.redirect("/login");
  }
  res.json({ user: req.user });
});
`})}),`
`,e.jsx(n.h2,{children:"Environment Variables:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`# .env
GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123
SESSION_SECRET=super-secret-session-key
`})}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Get credentials at"}),": ",e.jsx(n.a,{href:"https://console.cloud.google.com/",children:"Google Cloud Console"})," → APIs & Services → Credentials."]}),`
`]}),`
`,e.jsx(n.h2,{children:"Summary#"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"OAuth 2.0"})," = delegate authentication to third-party providers"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Authorization Code Flow"})," = standard for server-side apps"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Passport.js"})," = middleware that handles OAuth flows"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Google Strategy"})," = ",e.jsx(n.code,{children:"passport-google-oauth20"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Session"})," = required for Passport.js to maintain login state"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Scopes"})," = what data you're requesting (",e.jsx(n.code,{children:"profile"}),", ",e.jsx(n.code,{children:"email"}),", etc.)"]}),`
`]})]})}function l(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(r,{...s})}):r(s)}export{l as default};
