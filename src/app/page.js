import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Exact Match */}
      <section className="bg-gradient-to-r from-teal-400 to-blue-500 text-white relative overflow-hidden min-h-screen">
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Content - Full width on mobile */}
            <div className="text-center lg:text-left space-y-8 lg:col-span-1 col-span-2">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                <span style={{ color: '#F48C06' }}>Studying</span> Online is now<br className="hidden lg:block" />
                much easier
              </h1>
              <p className="text-lg text-white max-w-lg lg:max-w-lg mx-auto lg:mx-0 leading-relaxed">
                TOTC is an interesting platform that will teach you in more an interactive way
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
                <button className="bg-white text-teal-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg">
                  Join for free
                </button>
                <div className="flex items-center gap-4 cursor-pointer group">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-opacity-30 transition-all">
                    <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <span className="text-lg font-medium">Watch how it works</span>
                </div>
              </div>
            </div>

            {/* Right Image Section - Hidden on Mobile */}
            <div className="relative hidden lg:flex justify-center">
              {/* Main Student Image */}
              <div className="relative z-10">
                <Image
                  src="/landingpage.png"
                  alt="Student with graduation cap"
                  width={500}
                  height={600}
                  className="w-full max-w-lg object-contain"
                  priority
                />
              </div>

              {/* 250k Assisted Student Card - Top Left */}
              <div className="absolute top-16 left-8 bg-white rounded-2xl p-4 shadow-2xl z-20 w-64">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-800">250k</div>
                    <div className="text-sm text-gray-600">Assisted student</div>
                  </div>
                </div>
              </div>

              {/* Congratulations Card - Right Side */}
              <div className="absolute top-32 right-4 bg-white rounded-2xl p-4 shadow-2xl z-20 w-80">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-800 text-lg">Congratulations</div>
                    <div className="text-sm text-gray-600">Your admission completed</div>
                  </div>
                </div>
              </div>

              {/* User Experience Class Card - Bottom Left */}
              <div className="absolute bottom-20 left-4 bg-white rounded-2xl p-4 shadow-2xl z-20 w-72">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <Image
                      src="/landingpage.png"
                      alt="Instructor"
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">User Experience Class</div>
                    <div className="text-sm text-gray-600">Today at 12:00 PM</div>
                  </div>
                </div>
                <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition-colors w-full font-medium">
                  Join Now
                </button>
              </div>

              {/* Red Notification Icon - Top Right */}
              <div className="absolute top-8 right-16 w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center z-20 shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h16v2H4V6zM4 11h16v2H4v-2zM4 16h16v2H4v-2z"/>
                </svg>
              </div>

              {/* Background Decorative Dots */}
              <div className="absolute top-12 right-8 w-3 h-3 bg-yellow-400 rounded-full opacity-70"></div>
              <div className="absolute top-40 right-20 w-2 h-2 bg-pink-400 rounded-full opacity-60"></div>
              <div className="absolute bottom-32 right-12 w-4 h-4 bg-purple-400 rounded-full opacity-50"></div>
              <div className="absolute bottom-16 right-24 w-6 h-6 bg-orange-300 rounded-full opacity-40"></div>
              <div className="absolute top-24 left-16 w-2 h-2 bg-green-400 rounded-full opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L1440 120L1440 0C1200 60 960 80 720 40C480 0 240 20 0 40L0 120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <div className="w-20 h-20 bg-orange-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">250k</div>
              <div className="text-gray-600 font-medium text-lg">Assisted Students</div>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-gray-600 font-medium text-lg">Online Courses</div>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 bg-teal-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium text-lg">Expert Instructors</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}