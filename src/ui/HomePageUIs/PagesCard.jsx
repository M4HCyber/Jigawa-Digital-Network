import {
  HiOutlineDocumentText,
  HiOutlineUsers,
  HiOutlineGlobeAlt,
  HiOutlineCalendar,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
} from "react-icons/hi2";
import PagesCardItem from "./PagesCardItem";
const services = [
  {
    id: crypto.randomUUID(),
    icon: HiOutlineDocumentText,
    title: "News & Updates",
    description:
      "Stay informed with the latest digital tranformation news, government initiatives and tech developments in Jagawa State.",
  },

  {
    id: crypto.randomUUID(),
    icon: HiOutlineUsers,
    title: "Community Network",
    description:
      "Connect with professionals, students, entrepreneurs, and organizations. Build meaningful relationships and collaborate on projects",
  },

  {
    id: crypto.randomUUID(),
    icon: HiOutlineGlobeAlt,
    title: "Digital Services",
    description:
      "Stay informed with the latest digital transformation news, government initiatives, and tech developments in Jigawa State.",
  },

  {
    id: crypto.randomUUID(),
    icon: HiOutlineCalendar,
    title: "Events & Opportunities",
    description:
      "Discover ICT workshops, hackathons, conferences, job opportunities, and funding program in your area.",
  },
  {
    id: crypto.randomUUID(),
    icon: HiOutlineAcademicCap,
    title: "Learning Hub",
    description:
      "Access online courses, traning resources, and educational content to boost your digital skills and career prospects",
  },
  {
    id: crypto.randomUUID(),
    icon: HiOutlineBriefcase,
    title: "Business Directory",
    description:
      "Showcase your business, discover local startups, and find partnership opportunities within Jigawa's growing tech ecosystems",
  },
];
function PagesCard() {
  return (
    <div className="grid grid-cols-2 justify-between gap-10 sm:grid-cols-3">
      {services.map((service) => (
        <PagesCardItem service={service} key={service.id} />
      ))}
    </div>
  );
}

export default PagesCard;
