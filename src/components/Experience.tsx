import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Junior Instructor for Youth Coding",
      company: "Uncommon",
      location: "Mufakose, Harare",
      period: "January 2025 – Current",
      type: "Voluntary",
      description: [
        "Instructed youth in coding fundamentals, fostering an interest in technology and problem-solving",
        "Developed and delivered engaging coding lessons and practical exercises",
        "Mentored students, providing guidance and support in their learning journey"
      ]
    }
  ];

  const education = [
    {
      degree: "Software Development, Major: Software Engineering and Full Stack Developer",
      institution: "Uncommon.org",
      location: "Harare, Zimbabwe",
      period: "Current",
      status: "In Progress"
    }
  ];

  return (
    <section id="experience" className="py-20 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Experience & <span className="text-gradient">Education</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          My journey in software development and continuous learning
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Experience Section */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-primary mb-6">Work Experience</h3>
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition hover:scale-105"
            >
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-xl text-primary">{exp.title}</CardTitle>
                  <Badge variant="outline" className="w-fit border-accent text-accent">
                    {exp.type}
                  </Badge>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Education Section */}
        <div className="space-y-8">
          <h3 className="text-2xl font-semibold text-accent mb-6">Education</h3>
          {education.map((edu, index) => (
            <Card 
              key={index}
              className="card-gradient border-accent/20 hover:border-accent/40 smooth-transition hover:scale-105"
            >
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-xl text-accent">{edu.degree}</CardTitle>
                  <Badge variant="outline" className="w-fit border-primary text-primary">
                    {edu.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{edu.institution}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      {edu.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {edu.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
          
          {/* Languages Card */}
          <Card className="card-gradient border-accent/20">
            <CardHeader>
              <CardTitle className="text-xl text-accent">Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-foreground">English</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">Fluent</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Shona</span>
                  <Badge variant="secondary" className="bg-accent/10 text-accent">Native</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;