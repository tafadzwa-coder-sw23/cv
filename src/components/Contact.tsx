import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "bobbypanashe09@gmail.com",
      href: "mailto:bobbypanashe09@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+263 785767456",
      href: "tel:+263785767456"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Harare, Zimbabwe",
      href: "#"
    }
  ];

  return (
    <section id="contact" className="py-20 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Let's discuss how we can work together to bring your ideas to life
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold text-primary mb-6">Let's Connect</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I'm always excited to discuss new opportunities, innovative projects, or just chat about technology. 
              Whether you're looking for a developer to join your team or need help bringing your ideas to life, 
              I'd love to hear from you.
            </p>
          </div>
          
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <Card 
                key={item.label}
                className="card-gradient border-primary/20 hover:border-primary/40 smooth-transition hover:scale-105"
              >
                <CardContent className="p-6">
                  <a 
                    href={item.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground smooth-transition">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.label}</h4>
                      <p className="text-muted-foreground group-hover:text-primary smooth-transition">
                        {item.value}
                      </p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="card-gradient border-accent/20">
            <CardHeader>
              <CardTitle className="text-accent">Why Work With Me?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-accent mt-1">✓</span>
                <span className="text-muted-foreground">Passionate about solving real-world problems</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent mt-1">✓</span>
                <span className="text-muted-foreground">Full-stack expertise with modern technologies</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent mt-1">✓</span>
                <span className="text-muted-foreground">Committed to clean, efficient code</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent mt-1">✓</span>
                <span className="text-muted-foreground">Experience mentoring and teaching</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Contact Form */}
        <Card className="card-gradient border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Send a Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">First Name</label>
                <Input placeholder="John" className="bg-background/50 border-primary/20 focus:border-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Last Name</label>
                <Input placeholder="Doe" className="bg-background/50 border-primary/20 focus:border-primary" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input 
                type="email" 
                placeholder="john@example.com" 
                className="bg-background/50 border-primary/20 focus:border-primary" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Subject</label>
              <Input 
                placeholder="Project Discussion" 
                className="bg-background/50 border-primary/20 focus:border-primary" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Message</label>
              <Textarea 
                placeholder="Tell me about your project or how we can work together..." 
                rows={6}
                className="bg-background/50 border-primary/20 focus:border-primary resize-none" 
              />
            </div>
            
            <Button className="w-full hero-gradient text-primary-foreground hover:scale-105 smooth-transition glow-effect">
              <Send className="mr-2 h-5 w-5" />
              Send Message
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;