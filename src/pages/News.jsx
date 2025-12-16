import Header from "../ui/Header";
import Section from "../ui/Section";
import NewsSectionCard from "../ui/News&Update/NewsSectionCard";
import Wrapper from "../ui/Wrapper";
import NewsFiltering from "../ui/News&Update/NewsFiltering";
import NewsPagination from "../ui/News&Update/NewsPagination";
import Button from "../ui/Button";
import Footer from "../ui/Footer";

function News() {
  return (
    <>
      <Header />
      <Wrapper>
        <Section type="column">
          <div className="flex flex-col justify-between gap-3 md:flex-row">
            <h2>News & Updates</h2>
            <NewsFiltering />
          </div>
          <NewsSectionCard />
          <div>
            <NewsPagination />
          </div>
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
      </Wrapper>
    </>
  );
}

export default News;
