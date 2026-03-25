import { ArrowRight, BarChart3, BookOpen, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Master Excel & Transform Your Business Data
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
              Professional Excel templates and expert training courses designed to help you analyze data, automate workflows, and make better business decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#templates"
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Browse Templates
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-gray-50 transition-all border-2 border-emerald-600"
              >
                View Courses
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Professional Templates</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Ready-to-use Excel templates for business analytics</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow mt-8">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Expert Training</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Comprehensive video courses from beginner to advanced</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Data Analysis</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Master data visualization and business intelligence</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow mt-8">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-2xl">⚡</div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Automation</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Learn to automate tasks and save hours of work</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
