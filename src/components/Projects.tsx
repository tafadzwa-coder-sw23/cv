import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Buildlink Website",
      description: "A comprehensive project management platform for building firms featuring interactive dashboards for both company and admin users. Built with modern technologies to streamline project workflows and data management.",
      technologies: ["React", "JavaScript", "Python", "Node.js", "MySQL", "AI/ML"],
      features: [
        "Interactive dashboards for company and admin",
        "MySQL database for user and project data management",
        "Semi-human and Machine Learning AI integration",
        "Real-time project tracking and analytics"
      ],
      status: "Completed",
      type: "Full Stack"
    },
    {
      title: "Youth Coding Platform",
      description: "Educational platform developed during my role as Junior Instructor, featuring interactive coding lessons and practical exercises for youth learning programming fundamentals.",
      technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
      features: [
        "Interactive coding lessons",
        "Student progress tracking",
        "Practical exercise modules",
        "Mentorship tools and resources"
      ],
      status: "In Progress",
      type: "Educational"
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website showcasing my development skills and projects. Built with React, TypeScript, and Tailwind CSS featuring smooth animations and a beautiful design system.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      features: [
        "Responsive design",
        "Smooth animations",
        "Modern UI/UX",
        "Performance optimized"
      ],
      status: "Completed",
      type: "Frontend"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing my passion for building impactful solutions
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition hover:scale-105 hover:glow-effect flex flex-col"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <CardTitle className="text-xl text-primary">{project.title}</CardTitle>
                  <div className="flex gap-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        project.status === 'Completed' 
                          ? 'border-green-500 text-green-500' 
                          : 'border-yellow-500 text-yellow-500'
                      }`}
                    >
                      {project.status}
                    </Badge>
                    <Badge variant="secondary" className="text-xs bg-accent/10 text-accent">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-primary mb-3">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1 text-xs">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-accent mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech}
                        variant="secondary" 
                        className="text-xs bg-primary/10 text-primary border-primary/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 mt-auto">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Live
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Github className="mr-2 h-4 w-4" />
                    Source
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="hover:scale-105 smooth-transition">
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;