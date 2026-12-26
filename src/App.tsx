import Masthead from './components/Masthead';
import FrontPage from './components/FrontPage';
import CaseStudies from './components/CaseStudies';
import Fixes from './components/Fixes';
import Projects from './components/Projects';
import Work from './components/Work';
import Colophon from './components/Colophon';
import SmoothScroll from './components/SmoothScroll';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="min-h-screen">
      <SmoothScroll />
      <Cursor />
      <Masthead />
      <main>
        <FrontPage />
        <CaseStudies />
        <Fixes />
        <Projects />
        <Work />
      </main>
      <Colophon />
    </div>
  );
}

export default App;
