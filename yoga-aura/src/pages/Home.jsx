import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ProgramsGrid from "../components/ProgramsGrid";
import InstructorsSection from "../components/InstructorsSection";
import WhyYoga from "../components/WhyYoga";
import JourneyTimeline from "../components/JourneyTimeline";
import HealthChatBot from "../components/HealthChatBot";

// 👇 HealthChatbot ko import karo (correct path pe dhyan dena)

const Home = () => {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <HeroSection />
      <ProgramsGrid />
      <InstructorsSection />
      <WhyYoga />
      <JourneyTimeline />

      {/* 👇 Chatbot fixed position me bottom-right corner pe dikhane ke liye */}
      <div className="fixed bottom-4 right-4 z-50">
        <HealthChatBot></HealthChatBot>
      </div>
    </div>
  );
};

export default Home;
