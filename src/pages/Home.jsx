import {
  HiOutlineBolt,
  HiOutlineCheck,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import Button from "../ui/Button";
import Section from "../ui/Section";
import Organizations from "../ui/HomePageUIs/Organizations";
import SectionDescription from "../ui/HomePageUIs/SectionDescription";
import SectionDescImg from "../ui/HomePageUIs/SectionDescImg";
import SectionDescItem1 from "../ui/HomePageUIs/SectionDescItem1";
import SectionDescItem2 from "../ui/HomePageUIs/SectionDescItem2";
import SectionDescItem3 from "../ui/HomePageUIs/SectionDescItem3";
import SectionDescItem4 from "../ui/HomePageUIs/SectionDescItem4";
import SectionDescItem5 from "../ui/HomePageUIs/SectionDescItem5";
import SectionDescItem6 from "../ui/HomePageUIs/SectionDescItem6";
import SectionDescItem7 from "../ui/HomePageUIs/SectionDescItem7";
import PagesCard from "../ui/HomePageUIs/PagesCard";
import EventsCard from "../ui/HomePageUIs/EventsCard";
import Filter from "../ui/Filter";
import StoriesCard from "../ui/HomePageUIs/StoriesCard";
import LearningCards from "../ui/HomePageUIs/LearningCards";
import NewsUpdatesCard from "../ui/HomePageUIs/NewsUpdatesCard";
import Footer from "../ui/Footer";
import Header from "../ui/Header";
import SpinnerFullPage from "../ui/SpinnerFull";

function Home() {
  return (
    <>
      <Header />
      <main className="h-dvh overflow-scroll">
        <Section>
          <SectionDescription>
            <SectionDescItem1 />
          </SectionDescription>
          <SectionDescImg src="./images/Frame 6.png" alt="frame" />
        </Section>
        <section className="flex flex-col gap-9 text-center md:my-32">
          <Organizations />
        </section>
        <Section type="colored">
          <SectionDescItem2 />
          <SectionDescImg src="./images/Frame 13.png" alt="frame" />
        </Section>
        <Section type="column">
          <SectionDescItem3 />
          <PagesCard />
        </Section>

        <Section type="column">
          <SectionDescItem4 />
          <Filter />
          <EventsCard />
        </Section>

        <Section type="column">
          <SectionDescItem5 />
          <StoriesCard />
          <Button to="/signup" type="center">
            Join the Network
          </Button>
        </Section>

        <Section type="surface-alt">
          <SectionDescItem6 />
          <LearningCards />
        </Section>

        <Section type="column">
          <SectionDescItem7 />
          <NewsUpdatesCard />
        </Section>

        <Section type="colored-column">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-primary-active px-10 py-12 text-white-foreground sm:mb-32 sm:px-20 sm:py-32">
            <div className="w-[40rem]">
              <h2 className="font-semibold">
                Ready to Join Jigawa's growing digital community?
              </h2>
            </div>
            <Button type="secondary" to="/signup">
              Join the Network
            </Button>
          </div>

          <Footer />
        </Section>
      </main>
    </>
  );
}

export default Home;
