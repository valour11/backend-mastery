import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Code, Database, Globe, Server, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CodeBlock } from "@/components/common/CodeBlock";
import { projectsData } from "@/data/course";

const difficultyColors = { beginner: "text-success bg-success/10", intermediate: "text-warning bg-warning/10", advanced: "text-danger bg-danger/10" };

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Button render={(props) => <Link to="/projects" {...props} />}>Back to Projects</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full py-12 md:py-16">
      <Container size="lg">
        <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: project.title }]} className="mb-8" />

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Badge className={`text-sm capitalize px-4 py-1 ${difficultyColors[project.difficulty]}`} variant="outline">{project.difficulty}</Badge>
            <span className="text-sm text-muted-foreground">{project.estimatedBuildTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-4 text-foreground/60 text-lg leading-relaxed">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 rounded-2xl border border-border bg-surface">
            <h3 className="font-semibold text-base mb-4 flex items-center gap-2"><Server className="w-4 h-4 text-primary" />Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (<span key={t} className="px-3 py-1.5 rounded-lg bg-surface-elevated text-sm font-medium">{t}</span>))}
            </div>
          </div>
          <div className="p-8 rounded-2xl border border-border bg-surface">
            <h3 className="font-semibold text-base mb-4 flex items-center gap-2"><Check className="w-4 h-4 text-success" />Features</h3>
            <ul className="space-y-2">
              {project.features.map((f) => (<li key={f} className="text-sm text-foreground/70 flex items-start gap-2"><span className="text-success mt-0.5">✓</span>{f}</li>))}
            </ul>
          </div>
        </div>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5 flex items-center gap-3"><Layers className="w-6 h-6 text-primary" />Architecture</h2>
          <p className="text-lg text-foreground/70 leading-relaxed">{project.architecture}</p>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5 flex items-center gap-3"><Code className="w-6 h-6 text-primary" />Folder Structure</h2>
          <CodeBlock language="bash" code={project.folderStructure} />
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5 flex items-center gap-3"><Globe className="w-6 h-6 text-primary" />API Endpoints</h2>
          <div className="rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-surface-elevated">
                <tr>
                  <th className="text-left px-6 py-4 font-medium text-muted-foreground">Method</th>
                  <th className="text-left px-6 py-4 font-medium text-muted-foreground">Path</th>
                  <th className="text-left px-6 py-4 font-medium text-muted-foreground">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {project.apiEndpoints.map((ep) => (
                  <tr key={ep.path} className="hover:bg-surface-elevated/30">
                    <td className="px-6 py-4">
                      <Badge className={`text-xs font-mono ${ep.method === "GET" ? "bg-success/10 text-success" : ep.method === "POST" ? "bg-accent/10 text-accent" : ep.method === "PUT" ? "bg-warning/10 text-warning" : ep.method === "DELETE" ? "bg-danger/10 text-danger" : "bg-info/10 text-info"}`} variant="outline">{ep.method}</Badge>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">{ep.path}</td>
                    <td className="px-6 py-4 text-muted-foreground">{ep.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5 flex items-center gap-3"><Database className="w-6 h-6 text-primary" />Database Schema</h2>
          <CodeBlock language="text" code={project.databaseSchema} />
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5">Deployment Guide</h2>
          <p className="text-lg text-foreground/70 whitespace-pre-line leading-relaxed">{project.deploymentGuide}</p>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-5">Scaling Considerations</h2>
          <ul className="space-y-3">
            {project.scalingConsiderations.map((s) => (
              <li key={s} className="flex items-start gap-3 text-lg text-foreground/70"><span className="text-primary mt-1">→</span>{s}</li>
            ))}
          </ul>
        </motion.section>

        <div className="flex items-center gap-4 pt-8 border-t border-border">
          <Link to="/projects" className="flex items-center gap-2 text-base text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            All Projects
          </Link>
        </div>
      </Container>
    </div>
  );
}
