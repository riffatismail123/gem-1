import Link from "next/link";

const About = () => {
  const techTopics = [
    {
      id: "ai",
      name: "Artificial Intelligence",
      description: "Our AI algorithms analyze thousands of recipes, user preferences, and cooking patterns to generate perfect recipes.",
      color: "from-blue-500 to-cyan-500",
      icon: "🤖"
    },
    {
      id: "iot",
      name: "Internet of Things",
      description: "Connect your kitchen appliances through our IoT platform.",
      color: "from-green-500 to-emerald-500",
      icon: "🔗"
    },
    {
      id: "blockchain",
      name: "Blockchain Technology",
      description: "Every ingredient is tracked on our private blockchain.",
      color: "from-purple-500 to-violet-500",
      icon: "⛓️"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-linear-to-br from-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Technology Behind the <span className="text-green-400">Taste</span>
            </h1>
            <p className="text-xl text-blue-200 mb-8">
              We're engineering culinary experiences using cutting-edge technology.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              <span className="mr-2">👨‍💻</span> Meet Our Tech Team
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Topics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Technology Stack
            </h2>
          </div>

          <div className="space-y-12">
            {techTopics.map((topic) => (
              <div 
                key={topic.id} 
                id={topic.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="md:flex">
                  <div className={`md:w-1/3 bg-linear-to-r ${topic.color} p-8 flex items-center justify-center`}>
                    <div className="text-center">
                      <div className="text-6xl mb-4">{topic.icon}</div>
                      <h3 className="text-2xl font-bold text-white">{topic.name}</h3>
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8">
                    <p className="text-gray-700 text-lg mb-6">
                      {topic.description}
                    </p>
                    <Link 
                      href={`/contact?topic=${topic.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
                    >
                      Get {topic.name} Support →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Navigation */}
      <section className="py-16 bg-linear-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            Ready to Explore More?
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all inline-flex items-center"
            >
              <span className="mr-2">🏠</span> Back to Home
            </Link>
            <Link 
              href="/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all inline-flex items-center"
            >
              <span className="mr-2">💬</span> Contact Tech Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;