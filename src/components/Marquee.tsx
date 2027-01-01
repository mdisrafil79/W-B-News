import { cacheLife } from "next/cache";
import MarqueeText from "react-marquee-text";
import "react-marquee-text/dist/styles.css";

interface Headline {
  id: string;
  title: string;
}

const Marquee = async () => {
  "use cache";
  cacheLife("minutes");

  let headlines: Headline[] = [];

  try {
    const res = await fetch("https://news-api-v2.vercel.app/api/news?limit=10");
    if (!res.ok) {
      throw new Error(`News API returned ${res.status}`);
    }
    const data = await res.json();
    headlines = Array.isArray(data?.data) ? data.data : [];
  } catch (error) {
    console.error("Could not load marquee headlines:", error);
  }

  if (headlines.length === 0) {
    return null;
  }

  return (
    <div className="bg-red-700 text-white">
      <div className="flex max-w-7xl mx-auto">
        <div className="bg-red-800 py-1 px-5 font-bold">সর্বশেষ</div>
        <MarqueeText className="py-1" direction="right" duration={10}>
          {headlines.map((h) => (
            <span key={h.id}>
              <span>{h.title}</span>
              <span className="mx-5">•</span>
            </span>
          ))}
        </MarqueeText>
      </div>
    </div>
  );
};

export default Marquee;
