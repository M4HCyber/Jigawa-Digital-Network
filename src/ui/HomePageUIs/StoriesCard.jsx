import { useState } from "react";
import Paginations from "../Paginations";
import StoriesCardItem from "./StoriesCardItem";

const stories = [
  {
    story:
      "Joining Jigawa Digital Network connect me with mentors who helped scale my tech startup successfully",
    name: "Aysha Umar",
    title: "Founder, Jigawa Techies Hub",
    imgUrl: "./images/Frame 41.png",
  },

  {
    story:
      "A major fintech and Ai gathering, driving innovation across Nigeria, relevant to Jigawa's digital growth",
    name: "Mahmoud Ibrahim",
    title: "CEO, DigiServe Solutions",
    imgUrl: "./images/Frame 41-1.png",
  },

  {
    story:
      "The events and resources inpired me to start my first innovation project with local entrepreneurs",
    name: "Zainab Nisa",
    title: "Student Innovator, Dutse University",
    imgUrl: "./images/Frame 41-2.png",
  },

  {
    story:
      "Through Jigawa Digital Network, I gained access to coding bootcamps that sharpened my programming skills.",
    name: "Suleiman Abdullahi",
    title: "Software Developer, Kano",
    imgUrl: "./images/Frame 41-2.png",
  },
  {
    story:
      "The network provided me with internship opportunities that opened doors into the tech industry.",
    name: "Hauwa Musa",
    title: "Intern, Abuja Tech Hub",
    imgUrl: "./images/Frame 41-2.png",
  },
  {
    story:
      "I was able to collaborate with other innovators on climate-smart solutions for local communities.",
    name: "Ibrahim Adamu",
    title: "Research Fellow, Jigawa Innovation",
    imgUrl: "./images/Frame 41-2.png",
  },
  {
    story:
      "The mentorship sessions gave me the confidence to pitch my ideas at national competitions.",
    name: "Fatima Usman",
    title: "Entrepreneur, Dutse",
    imgUrl: "./images/Frame 41-2.png",
  },
  {
    story:
      "With the help of JDN, I built strong professional connections that supported my career journey.",
    name: "Bashir Lawal",
    title: "Tech Enthusiast, Hadejia",
    imgUrl: "./images/Frame 41-2.png",
  },
  {
    story:
      "The digital literacy programs empowered women in my community to embrace online opportunities.",
    name: "Maryam Ibrahim",
    title: "Community Organizer, Ringim",
    imgUrl: "./images/Frame 41-2.png",
  },
];

function StoriesCard() {
  const reviewsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(stories.length / reviewsPerPage);
  const startIndex = currentPage * reviewsPerPage;
  const currentStories = stories.slice(startIndex, startIndex + reviewsPerPage);

  return (
    <>
      <div className="mb-10 grid items-center justify-between gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {currentStories.map((story) => {
          return <StoriesCardItem story={story} key={story.name} />;
        })}
      </div>
      <Paginations
        totalPages={totalPages}
        onSetCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
    </>
  );
}

export default StoriesCard;
