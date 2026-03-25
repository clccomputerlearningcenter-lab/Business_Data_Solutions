import Header from './components/Header';
import Hero from './components/Hero';
import TemplatesSection from './components/TemplatesSection';
import CoursesSection from './components/CoursesSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TemplatesSection />
        <CoursesSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
