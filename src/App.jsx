import "./App.css";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ThemeProvider } from "./context/ThemeContext";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Courses } from "./components/Courses";
import { Features } from "./components/Features";
import { Roadmap } from "./components/Roadmap";
import { Stats } from "./components/Stats";
import { StudentReviews } from "./components/StudentReviews";
import Projects from "./pages/Projects";
import ContactPage from "./pages/ContactPage";
import CoursesPage from "./pages/CoursesPage";
import ProblemDetailPage from "./pages/ProblemDetailPage";
import PracticePage from "./pages/PracticePage";
import AlgorithmRoadmapPage from "./pages/AlgorithmRoadmapPage";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";


const HomePage = () => (
  <>
    <Hero />
    <Stats />
    <Courses />
    <Roadmap />
    <Features />
    <StudentReviews />

    
  </>
);

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white dark:bg-[#1a1a1a] transition-colors">
          <Header />
          

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/practices-questions" element={<ProblemDetailPage />} />
              <Route path="/roadmap" element={<AlgorithmRoadmapPage />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
