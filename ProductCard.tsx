import { Award, Users, Clock, Target } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About CLC Business Data Solutions</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We specialize in providing professional Excel templates and comprehensive training to help businesses and individuals leverage the power of data analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Training</h3>
            <p className="text-gray-600 leading-relaxed">
              Professional instruction from experienced Excel specialists
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Community Support</h3>
            <p className="text-gray-600 leading-relaxed">
              Join our community of learners and professionals
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Lifetime Access</h3>
            <p className="text-gray-600 leading-relaxed">
              Get lifetime access to all purchased templates and courses
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Practical Skills</h3>
            <p className="text-gray-600 leading-relaxed">
              Learn real-world skills you can apply immediately
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span className="text-gray-700 leading-relaxed">Professional templates designed by experts with years of experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span className="text-gray-700 leading-relaxed">Step-by-step video tutorials in Myanmar language</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span className="text-gray-700 leading-relaxed">Practical, real-world applications for businesses</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span className="text-gray-700 leading-relaxed">Continuous updates and new content</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Get Started Today</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Browse our collection of templates and courses to find the perfect solution for your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#templates"
                  className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors text-center"
                >
                  Browse Templates
                </a>
                <a
                  href="#courses"
                  className="px-6 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors border-2 border-emerald-600 text-center"
                >
                  View Courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
