import CardScroll from "@/components/CardScroll";
import Carousel from "@/components/Carousel";
import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import ImgTxt from "@/components/ImgTxt";
import MotionWrapper from "@/components/MotionWrapper";
import PlaylistCard from "@/components/PlaylistCard";
import ReviewsCard from "@/components/Reviews";

export default function Home() {
  return (
    <MotionWrapper>
      <main className="h-full">
      <Hero/>
      <CardScroll/>
      <ImgTxt/>
      <Carousel/>
      <PlaylistCard/>
      <ReviewsCard/>
      <CTA/>
    </main>
    </MotionWrapper>
  );
}
