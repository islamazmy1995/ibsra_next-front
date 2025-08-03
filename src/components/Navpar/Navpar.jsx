import Link from 'next/link'

export default function Navpar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-500">
                <span style={{ color: '#F48C06' }}>IBSRA</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-500 transition-colors">
              Home
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-blue-500 transition-colors">
              Courses
            </Link>
            <Link href="/careers" className="text-gray-700 hover:text-blue-500 transition-colors">
              Careers
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-blue-500 transition-colors">
              Blog
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-500 transition-colors">
              About Us
            </Link>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex space-x-4">
            <Link 
              href="/auth/login" 
              className="text-gray-700 hover:text-blue-500 px-4 py-2 transition-colors"
            >
              Login
            </Link>
            <Link 
              href="/auth/register" 
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button - Simple version */}
          <div className="md:hidden">
            <details className="relative">
              <summary className="p-2 cursor-pointer list-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </summary>
              
              {/* Mobile Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="flex flex-col py-2">
                  <Link href="/" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    Home
                  </Link>
                  <Link href="/courses" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    Courses
                  </Link>
                  <Link href="/careers" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    Careers
                  </Link>
                  <Link href="/blog" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    Blog
                  </Link>
                  <Link href="/about" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    About Us
                  </Link>
                  <hr className="my-2" />
                  <Link href="/auth/login" className="text-gray-700 hover:bg-gray-50 px-4 py-2">
                    Login
                  </Link>
                  <Link href="/auth/register" className="bg-blue-500 text-white hover:bg-blue-600 mx-2 my-1 px-4 py-2 rounded text-center">
                    Sign Up
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>
    </header>
  )
}