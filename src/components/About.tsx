import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Driven by the profound ability of technology to solve real-world problems
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <Card className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-primary">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                What drew me to software development was the profound ability of technology to solve real-world 
                problems and enhance daily life. My experience at an Uncommon Bootcamp solidified this passion, 
                showing me the power of bringing creative ideas to fruition through clean, efficient, and user-centric code.
              </p>
            </CardContent>
          </Card>
          
          <Card className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-accent">What I Do</h3>
              <p className="text-muted-foreground leading-relaxed">
                I thrive on developing both engaging front-end experiences and robust back-end systems. 
                My commitment extends beyond just coding - I focus on creating solutions that make a real impact.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <div className="text-4xl font-bold text-gradient">2+</div>
            <p className="text-muted-foreground">Years of Experience</p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-primary">15+</div>
              <p className="text-sm text-muted-foreground">Technologies</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-accent">5+</div>
              <p className="text-sm text-muted-foreground">Projects</p>
            </div>
          </div>
          
          <Card className="card-gradient border-primary/20">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-3 text-primary">Contact Info</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>📧 bobbypanashe09@gmail.com</p>
                <p>📱 +263 785767456</p>
                <p>📍 Harare, Zimbabwe</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;