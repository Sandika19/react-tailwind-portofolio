import { Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter, X } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    setTimeout(() => {}, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl"></div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
        Get In <span className="text-primary">Touch</span>
      </h2>

      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto ">Interested in collaborating or starting a new project? I’d love to hear from you—I’m always open to new possibilities.</p>

      <div className="grid grid-cols-1 p-6 md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8 text-center md:text-left mx-auto">
          <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4>Email</h4>
                <a href="mailto:sandikarizky19@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  sandikarizky19@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4>Phone</h4>
                <a href="tel:+6282246216381" className="text-muted-foreground hover:text-primary transition-colors">
                  (+62) 82246216381
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
              <div className="p-3 rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4>Location</h4>
                <p className="text-muted-foreground">Bekasi, Jawa Barat, Indonesia</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="pt-8">
            <h4 className="font-medium mb-4">Connect With Me</h4>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" target="_blank">
                <Linkedin />
              </a>
              <a href="#" target="_blank">
                <Twitter />
              </a>
              <a href="#" target="_blank">
                <Instagram />
              </a>
            </div>
          </div>
        </div>

        {/* Send a Message */}
        <div className="bg-card p-8 rounded-lg shadow-xs">
          <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

          <form action="" className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-4" placeholder="Rizky Sandika..." />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Your Email
              </label>
              <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-4" placeholder="user@user.com" />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-4 resize-none"
                placeholder="Hello i'd like to talk about..."
              />
            </div>

            <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>
              Send Message
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
