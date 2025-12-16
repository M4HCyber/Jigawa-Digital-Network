import SectionDescText from "../ui/EventsUIs/SectionDescText";
import Header from "../ui/Header";
import Section from "../ui/Section";
import EventsNav from "../ui/EventsUIs/EventsNav";
import Button from "../ui/Button";
import Footer from "../ui/Footer";
import EventsPageCards, {
  PastEventsCard,
} from "../ui/EventsUIs/EventsPageCards";
import SectionDescText2 from "../ui/EventsUIs/SectionDescText2";
import Toggler from "../ui/Toggler";

function Events() {
  return (
    <>
      <Header />
      <div className="h-dvh overflow-scroll">
        <Section type="column">
          <SectionDescText />
          <EventsNav />
          <EventsPageCards />
        </Section>
        <Section type="column">
          <SectionDescText2 />
          <div className="flex justify-end">
            <Toggler />
          </div>
          <PastEventsCard />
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
      </div>
    </>
  );
}

export default Events;
