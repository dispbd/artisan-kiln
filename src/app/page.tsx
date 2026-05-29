import Header from "@/components/Header";
import DesignTool from "@/components/DesignTool";
import OrderPanel from "@/components/OrderPanel";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 items-start">
            {/* Design Tool — desktop only */}
            <div className="hidden lg:block">
              <DesignTool />
            </div>

            {/* Order panel — always visible */}
            <div>
              <OrderPanel />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
