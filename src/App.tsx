import Masthead from './components/Masthead';
import FrontPage from './components/FrontPage';
import CaseStudies from './components/CaseStudies';
import Fixes from './components/Fixes';
import Work from './components/Work';
import Colophon from './components/Colophon';

function App() {
  return (
    <div className="min-h-screen">
      <Masthead />
      <main>
        <FrontPage />
        <CaseStudies />
        <Fixes />
        <Work />
      </main>
      <Colophon />
    </div>
  );
}

export default App;
