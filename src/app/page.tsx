import { Suspense } from "react";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <div>
      <Suspense fallback={<div className="bg-red-700 h-8" />}>
        <Marquee />
      </Suspense>
    </div>
  );
}
