import NewsSectionCardItem from "./NewsSectionCardItem";

const newsUpdates = [
  {
    id: crypto.randomUUID(),
    imgUrl: "./images/Frame 28-3.png",
    date: "Sep 1, 2025",
    title: "Tech Connect Jigawa 2025",
    description:
      "The event brough together 200+ entrepreneurs, innovators and policy makers to chart Jigawa's digital future",
    userImgUrl: "./images/Frame 41-2.png",
    userName: "John Doe",
    userDate: "18 Jan, 2025",
  },

  {
    id: crypto.randomUUID(),
    imgUrl: "./images/Frame 28-3.png",
    date: "Sep 1, 2025",
    title: "Tech Connect Jigawa 2025",
    description:
      "The event brough together 200+ entrepreneurs, innovators and policy makers to chart Jigawa's digital future",
    userImgUrl: "./images/Frame 41-2.png",
    userName: "John Doe",
    userDate: "18 Jan, 2025",
  },

  {
    id: crypto.randomUUID(),
    imgUrl: "./images/Frame 28-3.png",
    date: "Sep 1, 2025",
    title: "Tech Connect Jigawa 2025",
    description:
      "The event brough together 200+ entrepreneurs, innovators and policy makers to chart Jigawa's digital future",
    userImgUrl: "./images/Frame 41-2.png",
    userName: "John Doe",
    userDate: "18 Jan, 2025",
  },
];

function NewsSectionCards() {
  return (
    <div className="grid justify-around gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {newsUpdates.map((newsupdate) => (
        <NewsSectionCardItem newsupdate={newsupdate} key={newsupdate.id} />
      ))}
    </div>
  );
}

export default NewsSectionCards;
