import HomeHero from "../components/home/HomeHero";
import ExploreSection from "../components/home/ExploreSection";
import Container from "../components/layout/Container";
import LearningLoop from "../components/home/LearningLoop";
import ContributionSection from "../components/home/ContributionSection";

export default function HomePage() {
  return (
    <div className="pt-[150px] min-[801px]:pt-[202px]">
      <Container>
        <HomeHero />
        <ExploreSection />
      </Container>
      <LearningLoop />
      <ContributionSection />
    </div>
  );
}
