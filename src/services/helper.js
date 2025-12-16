const linkClass = ({ isActive }) =>
  isActive
    ? "text-primary-600-link max-md:text-white-foreground"
    : "hover:text-primary-600-link max-md:hover:text-white-foreground";

export function getDaysInMonths(year) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return months.map((month, index) => {
    // new Date(year, monthIndex + 1, 0) gives last day of that month
    const days = new Date(year, index + 1, 0).getDate();
    return { month, days };
  });
}

export function getMonthShortName(monthNumber) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // monthNumber is 1-based (1 = January)
  return months[monthNumber - 1] || null;
}

function parseEventDate(dateStr) {
  // Assuming your events have date like "09/15" (MM/DD)
  const [month, day] = dateStr.split("/").map(Number);
  const year = new Date().getFullYear();
  return new Date(year, month - 1, day);
}

export function filterEvents(events, filterType) {
  const today = new Date();
  const endOfWeek = new Date(today);
  endOfWeek.setDate(today.getDate() + 7);

  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const next30Days = new Date(today);
  next30Days.setDate(today.getDate() + 30);

  switch (filterType) {
    case "this-week":
      return events.filter((e) => {
        const d = parseEventDate(e.date);
        return d >= today && d <= endOfWeek;
      });

    case "this-month":
      return events.filter((e) => {
        const d = parseEventDate(e.date);
        return d >= today && d <= endOfMonth;
      });

    case "next-30-days":
      return events.filter((e) => {
        const d = parseEventDate(e.date);
        return d >= today && d <= next30Days;
      });

    case "all":
    default:
      return events;
  }
}

export default linkClass;
