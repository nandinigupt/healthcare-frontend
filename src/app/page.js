import Header from "../components/Header";
import Hero from "../components/Hero";
import SupportForm from "../components/SupportForm";
import Chatbot from "../components/Chatbot";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />

      {/* FULL WIDTH SECTION */}
      <main className="w-full">
        <SupportForm />
      </main>

      <Chatbot />
    </>
  );
}
