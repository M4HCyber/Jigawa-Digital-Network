import EventsPageCardItems from "./EventsPageCardItems";
const events = [
  {
    imgUrl: "./images/Frame 28-3.png",
    month: "Oct",
    time: "Day time sessions",
    days: "1-3",
    title: "FIN-Web Comference and Ai Expo",
    description:
      "A major fintech and Ai gathering, driving innovation across Nigeria, relevant to Jigawa's digital growth",
    status: "cta",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-22.png",
    month: "SEP",
    time: "9:00 AM to 6 PM",
    days: "1-4",
    title: "GITEX Nigeria 2025 Tech and AI",
    description:
      "Nigeria's premier tech and Ai expo hosted in Lagos and Abuja with virtual attendance options",
    status: "cta",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-11.png",
    month: "NOV",
    time: "Online",
    days: "21-22",
    title: "DevFest Lagos AI & Cloud Festival",
    description:
      "Google's developer festival in Lagos featuring Ai and cloud computing, with virtual participation available",
    status: "cta",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-3.png",
    month: "Oct",
    time: "Day time sessions",
    days: "1-3",
    title: "FIN-Web Comference and Ai Expo",
    description:
      "A major fintech and Ai gathering, driving innovation across Nigeria, relevant to Jigawa's digital growth",
    status: "closed",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-22.png",
    month: "SEP",
    time: "9:00 AM to 6 PM",
    days: "1-4",
    title: "GITEX Nigeria 2025 Tech and AI",
    description:
      "Nigeria's premier tech and Ai expo hosted in Lagos and Abuja with virtual attendance options",
    status: "closed",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-11.png",
    month: "NOV",
    time: "Online",
    days: "21-22",
    title: "DevFest Lagos AI & Cloud Festival",
    description:
      "Google's developer festival in Lagos featuring Ai and cloud computing, with virtual participation available",
    status: "ongoing",
    isPast: false,
  },

  {
    imgUrl: "./images/Frame 28-11.png",
    month: "NOV",
    time: "Online",
    days: "21-22",
    title: "Event Title",
    description:
      "Google's developer festival in Lagos featuring Ai and cloud computing, with virtual participation available",
    status: "completed",
    isPast: true,
  },

  {
    imgUrl: "./images/Frame 28-11.png",
    month: "NOV",
    time: "Online",
    days: "21-22",
    title: "Event Title",
    description:
      "Google's developer festival in Lagos featuring Ai and cloud computing, with virtual participation available",
    status: "completed",
    isPast: true,
  },

  {
    imgUrl: "./images/Frame 28-11.png",
    month: "NOV",
    time: "Online",
    days: "21-22",
    title: "Event Title",
    description:
      "Google's developer festival in Lagos featuring Ai and cloud computing, with virtual participation available",
    status: "completed",
    isPast: true,
  },
];
function EventsPageCards() {
  return (
    <div className="grid justify-between gap-10 sm:grid-cols-2 md:grid-cols-3">
      {events
        .filter((e) => !e.isPast)
        .map((event) => {
          return <EventsPageCardItems event={event} key={event.title} />;
        })}
    </div>
  );
}

export function PastEventsCard() {
  return (
    <div className="grid justify-between gap-10 sm:grid-cols-2 md:grid-cols-3">
      {events
        .filter((e) => e.isPast)
        .map((event) => (
          <EventsPageCardItems event={event} key={event.title} />
        ))}
    </div>
  );
}

export default EventsPageCards;
