import LearningCardItem from "./LearningCardItem";

const learnings = [
  {
    imgUrl: "./images/Frame 27.jpg",
    tooltip: "Blog",
    name: "Blog post",
    title: "Getting Started with Digital Innovation",
    description:
      "Learn the basics of launching digitalprojects and discover opportunities to innovate in Jigawa State, Nigeria",
  },
  {
    imgUrl: "./images/Frame 29.jpg",
    tooltip: "Document",
    name: "Printable",
    title: "Building Strong Tech Communities",
    description:
      "Here experts share insights on creating impactful tech communities and fostering collaboration locally.",
  },

  {
    imgUrl: "./images/Frame 30.jpg",
    tooltip: "Video Playlist",
    name: "Collection",
    title: "Essential Tools for Entrepreneurs",
    description:
      "Explore practical digital tools every innovation needs to start,manage, and grow projects effectively.",
  },
];
function LearningCards() {
  return (
    <div className="grid items-center justify-between gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
      {learnings.map((learning) => (
        <LearningCardItem learning={learning} key={learning.title} />
      ))}
    </div>
  );
}

export default LearningCards;
