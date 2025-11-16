import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "../config/siteData";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    feedback: "",
  });

  const [emailError, setEmailError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "email" && emailError) {
      setEmailError("");
    }
  };

  const handleEmailBlur = () => {
    if (formData.email && !validateEmail(formData.email)) {
      setEmailError("Please enter a valid email address");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setEmailError("Please enter a valid email address");
      toast.error("Please enter a valid email address");
      return;
    }

    const feedbackData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      feedback: formData.feedback,
    };

    try {
      const response = await fetch("http://localhost:5000/send-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(
          `Thank you, ${formData.name}! Your feedback has been received. 🌟\nWe appreciate your time and hope you have a wonderful day!`
        );

        setFormData({ name: "", email: "", phone: "", feedback: "" });
        setEmailError("");
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to send feedback. Please try again later.");
    }
  };

  const contactInfo = [
    { icon: Phone, title: "Phone", details: [siteConfig.contact.phone] },
    { icon: Mail, title: "Email", details: [siteConfig.contact.email] },
    { icon: MapPin, title: "Location", details: [siteConfig.contact.location] },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="mb-3 md:mb-4 text-3xl sm:text-4xl md:text-5xl" style={{ fontFamily: "Teko, sans-serif", fontWeight: 600 }}>
            {siteConfig.contactForm.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            {siteConfig.contactForm.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6" style={{ fontFamily: "Teko, sans-serif", fontWeight: 600 }}>
                {siteConfig.contactForm.formTitle}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm mb-2">
                    {siteConfig.contactForm.nameLabel} *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm mb-2">
                    {siteConfig.contactForm.emailLabel} *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleEmailBlur}
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                  {emailError && <p className="text-red-500 text-xs sm:text-sm mt-1">{emailError}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm mb-2">
                    {siteConfig.contactForm.phoneLabel}
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="feedback" className="block text-sm mb-2">
                    {siteConfig.contactForm.feedbackLabel} *
                  </label>
                  <Textarea
                    id="feedback"
                    name="feedback"
                    required
                    value={formData.feedback}
                    onChange={handleChange}
                    placeholder="Tell us about your printer issue or share your feedback..."
                    rows={5}
                    className="w-full resize-none"
                  />
                </div>

                <Button type="submit" className="w-full group text-sm sm:text-base">
                  {siteConfig.contactForm.submitButton}
                  <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </form>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="p-6 sm:p-8 h-full">
              <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6" style={{ fontFamily: "Teko, sans-serif", fontWeight: 600 }}>
                Contact Information
              </h3>
              <div className="space-y-4 sm:space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-3 sm:gap-4"
                    >
                      <div className="bg-red-100 p-2.5 sm:p-3 rounded-lg h-fit">
                        <Icon className="text-red-600" size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="mb-1 sm:mb-2 text-sm sm:text-base" style={{ fontFamily: "Teko, sans-serif", fontWeight: 600 }}>
                          {info.title}
                        </p>
                        {info.details.map((detail) => (
                          <p key={detail} className="text-gray-600 text-xs sm:text-sm break-words">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
