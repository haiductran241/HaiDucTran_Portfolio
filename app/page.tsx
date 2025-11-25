import Approach from "@/components/Approach";
import Certfications from "@/components/Certfications";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import RecentProjects from "@/components/RecentProjects";
import SplashCursor from "@/components/SplashCursor";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/data";
import { IoHome } from "react-icons/io5";

export default function Home() {
  return (
    <main
      className="relative bg-black flex justify-center items-center flex-col overflow-x-hidden
      mx-auto sm:px-10"
    >
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <RecentProjects />
        <Certfications />
        <Approach />
        <Footer />
        <SplashCursor />
      </div>
    </main>
  );
}
