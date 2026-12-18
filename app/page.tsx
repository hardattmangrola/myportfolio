import Sidebar from "@/components/layout/Sidebar";
import MainGrid from "@/components/layout/MainGrid";
import RightSidebar from "@/components/layout/RightSidebar";
import MobileNav from "@/components/layout/MobileNav";
import WelcomeWrapper from "@/components/welcome/WelcomeWrapper";
import { SoundProvider } from "@/components/sound/SoundProvider";

export default function Home() {
  return (
    <SoundProvider>
      <WelcomeWrapper>
        <div className="min-h-screen bg-[#09090b] p-3 text-white sm:p-5 lg:p-8 xl:h-screen xl:overflow-hidden">
          <div className="mx-auto flex h-full max-w-[1400px] flex-col overflow-hidden rounded-[20px] border border-neutral-800 bg-[#0e0e0e] shadow-2xl sm:rounded-[32px]">
            {/* Responsive Mobile Header for screens < 1280px */}
            <MobileNav />

            {/* Grid Layout: 1-column on mobile/tablet, 3-column on desktop */}
            <div className="grid min-h-0 flex-1 grid-cols-1 xl:grid-cols-[260px_1fr_260px] 2xl:grid-cols-[280px_1fr_280px]">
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
    </SoundProvider>
  );
}
