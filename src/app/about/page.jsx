export default function About() {
    return (
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-yellow-400">IBSRA</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Transforming education through innovative online learning experiences
            </p>
          </div>
        </section>
  
        {/* Mission & Vision */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Mission */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  At IBSRA, we believe that quality education should be accessible to everyone, everywhere. 
                  Our mission is to provide innovative, interactive, and engaging online learning experiences 
                  that empower students to achieve their academic and professional goals.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We strive to bridge the gap between traditional education and modern technology, 
                  creating a platform where learning is not just effective, but also enjoyable.
                </p>
              </div>
  
              {/* Vision */}
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Vision</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">🎯</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Excellence:</strong> Delivering world-class educational content and experiences
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">🌍</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Accessibility:</strong> Making quality education available to learners worldwide
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">🚀</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Innovation:</strong> Continuously evolving our platform with cutting-edge technology
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Why Choose IBSRA */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Why Choose IBSRA?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover what makes our platform the perfect choice for your learning journey
              </p>
            </div>
  
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">👨‍🏫</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Expert Instructors</h3>
                <p className="text-gray-600">
                  Learn from industry professionals and academic experts who bring real-world experience to every lesson.
                </p>
              </div>
  
              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Interactive Learning</h3>
                <p className="text-gray-600">
                  Engage with multimedia content, interactive quizzes, and hands-on projects that enhance your understanding.
                </p>
              </div>
  
              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">⏰</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Flexible Schedule</h3>
                <p className="text-gray-600">
                  Study at your own pace with 24/7 access to course materials that fit your busy lifestyle.
                </p>
              </div>
  
              {/* Feature 4 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Certified Courses</h3>
                <p className="text-gray-600">
                  Earn recognized certificates upon completion to boost your career and academic prospects.
                </p>
              </div>
  
              {/* Feature 5 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">👥</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Community Support</h3>
                <p className="text-gray-600">
                  Join a vibrant community of learners and get support from peers and instructors.
                </p>
              </div>
  
              {/* Feature 6 */}
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Affordable Pricing</h3>
                <p className="text-gray-600">
                  Access high-quality education at competitive prices with flexible payment options.
                </p>
              </div>
            </div>
          </div>
        </section>
  
        {/* Stats Section */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
              <p className="text-blue-100">Numbers that speak for our commitment to excellence</p>
            </div>
  
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">250K+</div>
                <div className="text-blue-100">Students Enrolled</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">1000+</div>
                <div className="text-blue-100">Courses Available</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Expert Instructors</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
                <div className="text-blue-100">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </section>
  
        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of successful learners who have transformed their careers with IBSRA. 
              Your future starts today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Browse Courses
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }