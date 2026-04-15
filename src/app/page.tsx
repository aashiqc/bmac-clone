import { DesignedForCreatorsSection } from "@/components/DesignedForCreatorsSection";
import { EarnMoreSection } from "@/components/EarnMoreSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MembershipsSection } from "@/components/MembershipsSection";
import { PostsSection } from "@/components/PostsSection";
import { ShopSection } from "@/components/ShopSection";
import { SupportSection } from "@/components/SupportSection";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-floral-white">
      <Header />
      <main className="relative w-full pt-0">
        <Hero />
        <div className="mt-16 flex flex-col gap-6 px-6 pb-10 lg:px-8">
          <SupportSection />
          <MembershipsSection />
          <ShopSection />
          <PostsSection />
          <DesignedForCreatorsSection />
          <EarnMoreSection />
        </div>
        <Footer />
      </main>
    </div>
  );
}
