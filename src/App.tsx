import { About, Contact, Header, Hero, Projects, Work } from './components/Sections';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  );
}
