import Header from "./components/Header";
import Hero from "./components/Hero";
import QuickAccess from "./components/QuickAccess";
import TVLCourses from "./components/TVLCourses";
import AboutTeacher from "./components/AboutTeacher";
import Footer from "./components/Footer";
import TeacherChatbot from "./components/Chatbot/TeacherChatbot";
function App() {
  return (
    <>
      <Header />
      <Hero />
      <QuickAccess />
      <TVLCourses />
      <AboutTeacher />
      <Footer />
      <TeacherChatbot />
    </>
  );
}

export default App;