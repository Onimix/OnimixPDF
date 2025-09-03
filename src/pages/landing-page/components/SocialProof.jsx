import React from 'react';
import Icon from '../../../components/AppIcon';

const SocialProof = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Legal Consultant",
      company: "Chen & Associates",
      content: "Finally, a PDF editor that respects client confidentiality. I can edit sensitive legal documents without worrying about data breaches or privacy violations.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Project Manager",
      company: "TechFlow Solutions",
      content: "The offline functionality is a game-changer. I can edit project documents during flights and remote work sessions without any internet dependency.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      role: "Research Director",
      company: "University Medical Center",
      content: "Perfect for handling research papers and grant applications. The privacy-first approach aligns perfectly with our data protection requirements.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=64&h=64&fit=crop&crop=face"
    }
  ];

  const stats = [
    {
      id: 1,
      value: "50K+",
      label: "Documents Edited",
      icon: "FileText"
    },
    {
      id: 2,
      value: "100%",
      label: "Privacy Protected",
      icon: "Shield"
    },
    {
      id: 3,
      value: "0",
      label: "Data Breaches",
      icon: "Lock"
    },
    {
      id: 4,
      value: "24/7",
      label: "Available Offline",
      icon: "Clock"
    }
  ];

  const trustedBy = [
    "Legal Firms",
    "Healthcare",
    "Education",
    "Finance",
    "Government",
    "Consulting"
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? "text-warning fill-current" : "text-muted-foreground"}
      />
    ));
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="TrendingUp" size={16} />
            <span>Trusted by Professionals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
            Join Thousands of Privacy-Conscious Users
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {stats?.map((stat) => (
              <div key={stat?.id} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon name={stat?.icon} size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat?.value}</div>
                <div className="text-muted-foreground font-medium">{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">
            What Our Users Say
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((testimonial) => (
              <div
                key={testimonial?.id}
                className="bg-surface border border-border rounded-2xl p-6 hover:shadow-floating transition-all duration-300"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {renderStars(testimonial?.rating)}
                </div>
                <blockquote className="text-muted-foreground leading-relaxed mb-6">
                  "{testimonial?.content}"
                </blockquote>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial?.avatar}
                    alt={testimonial?.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/images/no_image.png';
                    }}
                  />
                  <div>
                    <div className="font-semibold text-foreground">{testimonial?.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial?.role} at {testimonial?.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-muted-foreground mb-8">
            Trusted by professionals in
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {trustedBy?.map((industry, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-xl px-6 py-3 text-foreground font-medium hover:shadow-subtle transition-all duration-300"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>

        {/* Security Badges */}
        <div className="mt-16 bg-surface border border-border rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Security & Privacy Certifications
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our commitment to privacy and security is backed by industry standards and best practices.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="ShieldCheck" size={24} className="text-success" />
              </div>
              <div className="text-sm font-medium text-foreground">GDPR Compliant</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="Lock" size={24} className="text-primary" />
              </div>
              <div className="text-sm font-medium text-foreground">End-to-End Security</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="Eye" size={24} className="text-accent" />
              </div>
              <div className="text-sm font-medium text-foreground">Zero Tracking</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon name="Server" size={24} className="text-warning" />
              </div>
              <div className="text-sm font-medium text-foreground">No Server Storage</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;