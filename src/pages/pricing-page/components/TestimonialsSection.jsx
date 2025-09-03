import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Legal Counsel",
      company: "Morrison & Associates",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `OnimixPDF has revolutionized how we handle sensitive legal documents. The privacy-first approach gives us complete confidence that client information never leaves our control.`,
      rating: 5
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Project Manager",
      company: "TechFlow Solutions",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `The Pro tier's batch processing feature saves us hours every week. Being able to edit multiple contracts simultaneously while maintaining complete privacy is invaluable.`,
      rating: 5
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      role: "Research Director",
      company: "Academic Research Institute",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `As researchers handling confidential data, OnimixPDF's client-side processing is exactly what we needed. No more worrying about document security or compliance issues.`,
      rating: 5
    }
  ];

  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "2M+", label: "Documents Processed" },
    { value: "99.9%", label: "Uptime" },
    { value: "4.9/5", label: "User Rating" }
  ];

  return (
    <div className="space-y-12">
      {/* Usage Statistics */}
      <div className="bg-surface border border-border rounded-2xl p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-foreground mb-2">Trusted by Professionals</h3>
          <p className="text-muted-foreground">
            Join thousands of users who trust OnimixPDF for their document editing needs
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stat?.value}</div>
              <div className="text-sm text-muted-foreground">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="bg-card border border-border rounded-2xl p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-foreground mb-2">What Our Users Say</h3>
          <p className="text-muted-foreground">
            Real feedback from professionals using OnimixPDF Pro
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="bg-surface border border-border rounded-xl p-6">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
                ))}
              </div>
              
              <blockquote className="text-muted-foreground mb-6 italic">
                "{testimonial?.content}"
              </blockquote>
              
              <div className="flex items-center space-x-3">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-foreground">{testimonial?.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial?.role} at {testimonial?.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;