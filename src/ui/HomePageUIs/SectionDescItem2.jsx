import Button from "../Button";
import List from "./List";

function SectionDescItem2() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="font-semibold text-grey-900-primary">Why it Exist</h2>
      <p className="text-justify text-[1.1rem] sm:text-xl">
        Jigawa Digital Network isahub for innovators, entrepreneurs, and
        community leaders driving digital growth in Jigawa State. Or core
        benefits are:
      </p>
      <List />
      <div>
        <Button>Learn More About Us</Button>
      </div>
    </div>
  );
}

export default SectionDescItem2;
