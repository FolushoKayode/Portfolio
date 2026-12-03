import { projectsData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink, Download } from "lucide-react";

const featuredProjectIds = [
  "project-b",
  "project-e",
  "project-f",
  "project-a",
] as const;

const featuredProjects = featuredProjectIds.map((id) => {
  const project = projectsData.find((candidate) => candidate.id === id);
  if (!project) {
    throw new Error(`Featured project "${id}" is missing from projectsData.`);
  }
  return project;
});

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary">Featured Projects</h3>
          </div>
          <p className="text-muted-foreground max-w-md mt-4 md:mt-0">
            A selection of applied projects in business analytics, data analytics, artificial intelligence, and data visualization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white group overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="break-words text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                    {project.title}
                  </CardTitle>
                  {project.projectType && (
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {project.projectType}
                    </p>
                  )}
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                  {project.skillTags && project.skillTags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.skillTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-secondary/20 bg-secondary/5 px-2.5 py-1 text-xs font-medium text-primary/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex flex-col gap-3 pt-4 border-t border-gray-50 bg-gray-50/50">
                  {project.buttons.map((btn, idx) => (
                    <Button
                      key={idx}
                      variant={btn.type === "primary" ? "default" : "outline"}
                      className={`w-full justify-between group/btn ${
                        btn.type === "primary" 
                          ? "bg-primary hover:bg-primary/90" 
                          : "border-primary/20 text-primary hover:bg-primary/5"
                      }`}
                      asChild
                    >
                      <a 
                        href={btn.link} 
                        target={btn.isExternal ? "_blank" : undefined}
                        rel={btn.isExternal ? "noopener noreferrer" : undefined}
                      >
                        {btn.label}
                        {btn.isDownload ? (
                          <Download className="w-4 h-4 opacity-70" />
                        ) : (
                          <ExternalLink className="w-4 h-4 opacity-70 group-hover/btn:translate-x-1 transition-transform" />
                        )}
                      </a>
                    </Button>
                  ))}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
