"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ContactFormData, SupportTopic } from "@/types";

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    techTopic: "ai",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const supportTopics: SupportTopic[] = [
    { id: "ai", label: "AI Cooking Assistance", icon: "🤖", description: "Help with AI recipe generation" },
    { id: "iot", label: "IoT Device Setup", icon: "🔌", description: "Smart kitchen appliance issues" },
    { id: "vr", label: "VR Cooking Support", icon: "👓", description: "Virtual reality cooking problems" },
    { id: "blockchain", label: "Blockchain Tracking", icon: "⛓️", description: "Food traceability issues" },
    { id: "3dprint", label: "3D Printing Help", icon: "🖨️", description: "Food printing assistance" },
    { id: "general", label: "General Tech Support", icon: "🛠️", description: "Other technical issues" },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: "", email: "", techTopic: "ai", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-linear-to-r from-orange-400 to-pink-400 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Tech Support & <span className="text-yellow-300">Contact</span>
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get expert help with our technology stack. Our team of engineers and chefs are ready to assist you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/about#ai" className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all">
              🤖 AI Cooking Guide
            </Link>
            <Link href="/about#iot" className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all">
              🔗 IoT Setup Help
            </Link>
            <Link href="/" className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all">
              🏠 Back to Home
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Contact Our Tech Team
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below and our specialized tech support will contact you within 24 hours.
            </p>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                ✅ Message sent successfully! Our {formData.techTopic.toUpperCase()} team will contact you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">Tech Support Topic *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                  {supportTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setFormData({...formData, techTopic: topic.id})}
                      className={`p-3 rounded-lg border-2 transition-all ${formData.techTopic === topic.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-2xl mb-1">{topic.icon}</span>
                        <span className="text-sm font-medium">{topic.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <select
                  name="techTopic"
                  value={formData.techTopic}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {supportTopics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.icon} {topic.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  placeholder="Describe your technical issue or inquiry in detail..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-linear-to-r from-orange-600 to-red-600 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl"
              >
                🚀 Send to Tech Team
              </button>
            </form>
          </div>

          {/* Contact Info & Resources */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="bg-linear-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Contact Methods
              </h3>
              <div className="space-y-4">
                <div className="flex items-start p-4 bg-white rounded-xl border border-gray-200">
                  <div className="text-3xl mr-4">📧</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Email Support</h4>
                    <p className="text-gray-600">tech-support@techfoodblog.com</p>
                    <p className="text-sm text-gray-500 mt-1">Response time: 2-4 hours</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-white rounded-xl border border-gray-200">
                  <div className="text-3xl mr-4">💬</div>
                  <div>
                    <h4 className="font-bold text-gray-800">Live Chat</h4>
                    <p className="text-gray-600">Available 24/7 with AI assistant</p>
                    <p className="text-sm text-gray-500 mt-1">Human support: 9AM-9PM EST</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-white rounded-xl border border-gray-200">
                  <div className="text-3xl mr-4">📱</div>
                  <div>
                    <h4 className="font-bold text-gray-800">App Support</h4>
                    <p className="text-gray-600">In-app help center & tutorials</p>
                    <p className="text-sm text-gray-500 mt-1">Interactive troubleshooting</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Resources */}
            <div className="bg-linear-to-br from-green-50 to-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Quick Resources
              </h3>
              <div className="space-y-4">
                <Link 
                  href="/about#ai" 
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-green-300 transition-all group"
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">🤖</span>
                    <div>
                      <div className="font-semibold">AI Cooking Guide</div>
                      <div className="text-sm text-gray-600">Learn about AI recipe generation</div>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-green-600">→</span>
                </Link>
                <Link 
                  href="/about#iot" 
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-green-300 transition-all group"
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">🔗</span>
                    <div>
                      <div className="font-semibold">IoT Setup Tutorials</div>
                      <div className="text-sm text-gray-600">Smart kitchen device setup</div>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-green-600">→</span>
                </Link>
                <Link 
                  href="/" 
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-green-300 transition-all group"
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">🏠</span>
                    <div>
                      <div className="font-semibold">Back to Home</div>
                      <div className="text-sm text-gray-600">View all tech recipes</div>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-green-600">→</span>
                </Link>
              </div>
            </div>

            {/* Emergency Support */}
            <div className="bg-linear-to-br from-red-50 to-white border border-red-200 rounded-2xl p-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">🚨</div>
                <div>
                  <h4 className="text-xl font-bold text-red-800 mb-2">
                    Critical System Issues?
                  </h4>
                  <p className="text-red-700 mb-4">
                    For urgent technical failures or security concerns
                  </p>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold transition-all">
                    Emergency Hotline: 1-800-TECH-FOOD
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Support Hours */}
        <div className="mt-16 bg-linear-to-r from-gray-800 to-gray-900 text-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Support Availability
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-4">🤖</div>
              <h4 className="text-xl font-bold mb-2">AI Assistant</h4>
              <p className="text-gray-300">24/7 Instant Response</p>
              <p className="text-sm text-gray-400 mt-2">Basic troubleshooting & guidance</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-4">👨‍💻</div>
              <h4 className="text-xl font-bold mb-2">Technical Support</h4>
              <p className="text-gray-300">Mon-Fri, 9AM-9PM EST</p>
              <p className="text-sm text-gray-400 mt-2">Advanced technical issues</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-xl">
              <div className="text-4xl mb-4">👨‍🍳</div>
              <h4 className="text-xl font-bold mb-2">Culinary Support</h4>
              <p className="text-gray-300">Daily, 8AM-10PM EST</p>
              <p className="text-sm text-gray-400 mt-2">Recipe & cooking assistance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;