import Sidebar from "@/components/layout/Sidebar";
import MainGrid from "@/components/layout/MainGrid";
import RightSidebar from "@/components/layout/RightSidebar";
import MobileNav from "@/components/layout/MobileNav";
import WelcomeWrapper from "@/components/welcome/WelcomeWrapper";

export default function Home() {
  return (
    <WelcomeWrapper>
      <div className="min-h-screen bg-[#09090b] p-3 sm:p-5 lg:p-8 text-white">
        <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[20px] sm:rounded-[32px] border border-neutral-800 bg-[#0e0e0e] shadow-2xl">
          {/* Responsive Mobile Header for screens < 1280px */}
          <MobileNav />

          {/* Grid Layout: 1-column on mobile/tablet, 3-column on desktop */}
          <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr_280px] 2xl:grid-cols-[320px_1fr_320px]">
            {/* Desktop Left Sidebar */}
            <Sidebar />

            {/* Main Content Area (Hero, About, Services, Projects) */}
            <MainGrid />

            {/* Desktop Right Sidebar */}
            <RightSidebar />
          </div>
        </div>
      </div>
    </WelcomeWrapper>
  );
}
