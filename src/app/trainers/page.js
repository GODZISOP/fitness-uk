import Navbar from "../components/Navbar";
import TrainerNetworkSection from "../components/TrainerNetworkSection";
import Footer from "../components/Footer";

export const metadata = {
  title: "Global Personal Trainer Network & Directory | World Fitness Zone",
  description:
    "Explore the World Fitness Zone Global Personal Trainer Directory: Elite Tier 4, Experienced Coaches, and Certified Professionals worldwide.",
};

export default function TrainersDirectoryPage() {
  return (
    <div style={{ background: "#040a14", minHeight: "100vh", color: "#ffffff" }}>
      <Navbar theme="dark" />
      <main>
        <TrainerNetworkSection mode="full" />
      </main>
      <Footer />
    </div>
  );
}
