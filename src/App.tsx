import { About, Contact, Hero, Projects, StatusBar, Systems, Work, useReveal } from './components/Sections';

export default function App() {
  useReveal();
  return (
    <>
      <StatusBar />
      <main>
        <Hero />
        <Work />
        <Systems />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
