
import Navbar from "../components/Navbar";
import ComingSoon from "../components/ComingSoon";
import BackButton from "../components/BackButton";

export default function WorkshopsPage() {
  return (
    <main className="relative min-h-screen bg-[#0B0B3B]">
      <Navbar />

      {/* BACK BUTTON */}
      <div className="absolute left-6 top-36 z-30 md:left-10">
        <BackButton light />
      </div>

      <ComingSoon
        title="Floral Workshops"
        subtitle="Creative moments, beautiful flowers, and the art of floral design. Our workshops are coming soon."
        showHomeButton={false}
        showBrand={false}
        showDivider={false}
        backgroundImage="/images/workshop-bg.png"
      />
    </main>
  );
}
