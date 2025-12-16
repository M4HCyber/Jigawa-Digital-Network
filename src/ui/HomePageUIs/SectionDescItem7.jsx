import Button from "../Button";

function SectionDescItem7() {
  return (
    <div className="flex flex-wrap items-start gap-3 sm:justify-between">
      <div className="space-y-5">
        <h2>News & Updates</h2>
        <p className="smtext-xl text-[1.1rem]">
          Stay infomred aboiut Jigawa's digital journey.
        </p>
      </div>
      <Button to="/news">See All News</Button>
    </div>
  );
}

export default SectionDescItem7;
