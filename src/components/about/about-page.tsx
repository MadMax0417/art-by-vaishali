import { ArtistProcessSection } from "./artist-process";
import { MeetArtistSection } from "./meet-artist";
import { MoodBoardSection } from "./mood-board";
import { StoryHero } from "./story-hero";
import { WhyChooseSection } from "./why-choose";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_10%_10%,#2e1b46_0,#1b122d_42%,#110a1d_100%)] text-white">
      <main>
        <StoryHero />
        <MoodBoardSection />
        <MeetArtistSection />
        <ArtistProcessSection />
        <WhyChooseSection />
      </main>
    </div>
  );
}
