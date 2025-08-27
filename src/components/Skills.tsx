import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: ["Python", "JavaScript (ES6+)", "TypeScript", "Java", "Go", "C#"]
    },
    {
      title: "Front-End Development",
      icon: "🎨",
      skills: ["React", "Angular", "Vue.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Back-End Development",
      icon: "⚙️",
      skills: ["Node.js", "Express.js", "Django", "Flask", "Spring Boot", "ASP.NET Core", "RESTful APIs", "GraphQL"]
    },
    {
      title: "Databases",
      icon: "🗄️",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite", "DynamoDB"]
    },
    {
      title: "Cloud Platforms",
      icon: "☁️",
      skills: ["AWS", "Google Cloud", "Microsoft Azure", "EC2", "S3", "Lambda"]
    },
    {
      title: "DevOps & Tools",
      icon: "🛠️",
      skills: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Git", "JIRA", "Agile", "TDD"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proficient in modern technologies across the full development stack
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title}
              className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition hover:scale-105 hover:glow-effect"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="text-primary">{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill}
                      variant="secondary" 
                      className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 smooth-transition"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;