
import Navbar from "../components/Navbar";
import ComingSoon from "../components/ComingSoon";
import BackButton from "../components/BackButton";

export default function FloralAcademyPage() {
  return (
    <main className="relative min-h-screen bg-[#0B0B3B]">
      <Navbar />

      {/* BACK BUTTON */}
      <div className="absolute left-6 top-36 z-30 md:left-10">
        <BackButton light />
      </div>

      <ComingSoon
        title="Floral Academy"
        subtitle="A place to learn, explore, and grow your floral artistry. Our academy is coming soon."
        showHomeButton={false}
        showBrand={false}
        showDivider={false}
      />
    </main>
  );
}
