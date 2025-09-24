import CardScroll from "@/components/CardScroll";
import Carousel from "@/components/Carousel";
import Hero from "@/components/Hero";
import ImgTxt from "@/components/ImgTxt";
import PlaylistCard from "@/components/PlaylistCard";
import ReviewsCard from "@/components/Reviews";

export default function Home() {
  return (
    <main className="h-full">
      <Hero/>
      <CardScroll/>
      <ImgTxt/>
      <Carousel/>
      <PlaylistCard/>
      <ReviewsCard/>
    </main>
  );
}
