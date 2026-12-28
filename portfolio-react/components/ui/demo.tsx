import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";

const slides = [
  { title: "Green", color: "#00ff41" },
  { title: "Cyan", color: "#00f0ff" },
  { title: "Purple", color: "#a855f7" },
  { title: "Red", color: "#ff003c" },
];

export default function CoverflowDemo() {
  return <CoverflowCarousel slides={slides} />;
}
