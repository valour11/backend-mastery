import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Server,
  Code,
  Database,
  Shield,
  Cloud,
  TestTube,
  CheckCircle2,
  Star,
  GitCommit,
  Bird,
  BookOpen,
  Users,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RoadmapTimeline } from "@/components/common/RoadmapTimeline";
import { SearchModal } from "@/components/common/SearchModal";
import { Container, Section, SectionHeader, Grid } from "@/components/layout/Container";
import { courseData } from "@/data/course";

const features = [
  { icon: BookOpen, title: "Structured Learning Path", description: "9 phases from fundamentals to production, carefully sequenced for maximum retention." },
  { icon: Code, title: "Real Code Examples", description: "Every concept illustrated with production-quality code you can use immediately." },
  { icon: Server, title: "Hands-On Projects", description: "Build 7 real-world backend systems from scratch with full architecture guides." },
  { icon: Shield, title: "Security First", description: "Learn authentication, authorization, and OWASP security best practices." },
  { icon: Cloud, title: "DevOps & Deployment", description: "Docker, CI/CD, cloud platforms - ship with confidence." },
  { icon: TestTube, title: "Testing & Quality", description: "Unit tests, integration tests, and professional engineering workflows." },
];

const outcomes = [
  "Build production-ready REST APIs with Node.js and Express",
  "Design and query relational and NoSQL databases",
  "Implement JWT authentication and OAuth flows",
  "Deploy applications with Docker and CI/CD pipelines",
  "Write comprehensive tests for backend systems",
  "Architect scalable microservices and message queues",
  "Handle caching, rate limiting, and performance optimization",
  "Build real-time applications with WebSockets",
];

const techStack = ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Prisma", "Docker", "JWT", "Stripe", "Socket.IO", "Jest", "TypeScript"];

const testimonials = [
  { name: "Sarah Chen", role: "Full-Stack Developer", content: "This course took me from knowing basic JavaScript to building production APIs. The project-based approach is incredible.", rating: 5 },
  { name: "Marcus Johnson", role: "Junior Backend Engineer", content: "The phase-by-phase structure made complex topics digestible. I landed my first backend role after completing the projects.", rating: 5 },
  { name: "Priya Patel", role: "CS Student", content: "Better than most paid courses. The explanations are clear, code examples are practical, and projects are portfolio-worthy.", rating: 5 },
];

const faqs = [
  { question: "Is this course really free?", answer: "Yes, completely free. This is an open-source educational platform designed to make backend development accessible to everyone." },
  { question: "Do I need prior programming experience?", answer: "Basic JavaScript knowledge is helpful but not required. Phase 1 starts from absolute fundamentals and builds up gradually." },
  { question: "How long does it take to complete?", answer: "At a steady pace of 1-2 lessons per day, you can complete all 9 phases in about 3-4 months. Self-paced - no deadlines." },
  { question: "Will I get a certificate?", answer: "Currently no formal certificate, but the 7 projects you build are portfolio-ready and demonstrate real backend engineering skills." },
  { question: "Can I contribute to this platform?", answer: "Absolutely! This is open-source. You can contribute lessons, projects, or improvements via our GitHub repository." },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function LandingPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen w-full">
      {/* Hero */}
      <section className="relative overflow-hidden w-full py-12 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_70%)]" />
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
            <Badge variant="outline" className="mb-8 border-primary/30 text-primary text-sm px-4 py-1.5">Free & Open Source</Badge>
            <h1 className="text-3xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
              Master{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Backend Development
              </span>
            </h1>
            <p className="mt-8 text-xl md:text-2xl text-foreground/60 max-w-7xl mx-auto leading-relaxed tracking-normal">
              A comprehensive journey from backend fundamentals to production-ready engineering.
              Learn by building real APIs, databases, and systems.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link to="/course">
                <Button size="lg" className="gap-2 px-10 text-base h-12">StartLearning<ArrowRight className="w-4 h-4" /></Button>
              </Link>
              <button onClick={() => setSearchOpen(true)} className="px-10 py-3 rounded-xl border border-border text-base font-medium hover:bg-surface-elevated transition-colors h-12">Browse Lessons</button>
            </div>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-10 text-base text-muted-foreground">
              <span className="flex items-center gap-2.5"><BookOpen className="w-5 h-5" />{courseData.totalLessons} lessons</span>
              <span className="flex items-center gap-2.5"><Users className="w-5 h-5" />{courseData.phases.length} phases</span>
              <span className="flex items-center gap-2.5"><Trophy className="w-5 h-5" />{courseData.totalProjects} projects</span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Roadmap */}
      <Section>
        <SectionHeader
          title="Learning Roadmap"
          description="9 structured phases taking you from fundamentals to production-ready backend engineering."
        />
        <RoadmapTimeline />
      </Section>

      {/* Features */}
      <Section variant="muted">
        <SectionHeader
          title="What You&apos;ll Get"
          description="Everything you need to become a confident backend engineer."
        />
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Grid>
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.title} variants={item} className="flex flex-col p-8 rounded-2xl border border-border bg-surface hover:border-border-strong transition-all duration-200">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{feature.title}</h3>
                  <p className="text-base text-foreground/60 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </Grid>
        </motion.div>
      </Section>

      {/* Outcomes */}
      <Section>
        <div className="p-10 md:p-14 rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-elevated">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center tracking-tight">After completing this course, you&apos;ll be able to:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {outcomes.map((outcome, i) => (
              <motion.div key={outcome} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" />
                <span className="text-base text-foreground/80 leading-relaxed">{outcome}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section variant="gradient">
        <div className="text-center">
          <SectionHeader title="Technologies You&apos;ll Master" />
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech) => (
              <motion.span key={tech} whileHover={{ scale: 1.05 }} className="px-6 py-2.5 rounded-full border border-border bg-surface text-base font-medium text-foreground/80 hover:border-primary/30 hover:text-primary transition-colors cursor-default">{tech}</motion.span>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeader
          title="What Learners Say"
        />
        <Grid cols={3}>
          {testimonials.map((testimonial, i) => (
            <motion.div key={testimonial.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col p-8 rounded-2xl border border-border bg-surface">
              <div className="flex gap-1 mb-5">{Array.from({ length: testimonial.rating }).map((_, i) => (<Star key={i} className="w-5 h-5 fill-warning text-warning" />))}</div>
              <p className="text-base text-foreground/70 leading-relaxed mb-6 flex-1">&ldquo;{testimonial.content}&rdquo;</p>
              <div><p className="font-semibold text-base">{testimonial.name}</p><p className="text-sm text-muted-foreground">{testimonial.role}</p></div>
            </motion.div>
          ))}
        </Grid>
      </Section>

      {/* FAQ */}
      <Section variant="muted" containerSize="xl">
        <SectionHeader title="Frequently Asked Questions" />
        <Accordion className="space-y-3">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-border rounded-xl px-6">
              <AccordionTrigger className="text-left font-medium text-base p-5">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-foreground/70 leading-relaxed py-5">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <div className="p-12 md:p-16 rounded-3xl bg-gradient-to-br from-primary/10 via-surface to-accent/10 border border-border max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight">Ready to start your backend journey?</h2>
            <p className="text-lg text-foreground/60 mb-10 max-w-7xl mx-auto leading-relaxed">Join thousands of developers who&apos;ve gone from beginner to backend engineer with this free platform.</p>
            <Link to="/course">
                <Button size="lg" className="gap-2 px-10 text-base h-12">Begin Learning Now<ArrowRight className="w-4 h-4" /></Button>
              </Link>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="w-full border-t border-border py-16">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center"><Server className="w-5 h-5 text-primary-foreground" /></div>
              <span className="font-bold text-base">Backend Mastery</span>
            </div>
            <div className="flex items-center gap-8 text-base text-muted-foreground">
              <Link to="/course" className="hover:text-foreground transition-colors">Course</Link>
              <Link to="/projects" className="hover:text-foreground transition-colors">Projects</Link>
              <Link to="/resources" className="hover:text-foreground transition-colors">Resources</Link>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl hover:bg-surface-elevated transition-colors text-muted-foreground hover:text-foreground"><GitCommit className="w-5 h-5" /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl hover:bg-surface-elevated transition-colors text-muted-foreground hover:text-foreground"><Bird className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>Built with React, Vite, Tailwind CSS, and shadcn/ui. Open source and free forever.</p>
          </div>
        </Container>
      </footer>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
