import { HiArrowUpRight } from "react-icons/hi2";
import Button from "../Button";
import { Link } from "react-router-dom";

function EventsPageCardItems({ event }) {
  const { imgUrl, title, time, description, days, month, status } = event;
  return (
    <div className="flex flex-col gap-3">
      <div className="h-full">
        <img src={imgUrl} alt={imgUrl} className="h-full w-[100%]" />
      </div>
      <div className="grid grid-cols-[auto_auto] gap-2">
        <p className="text-sm font-semibold uppercase text-primary">{month}</p>
        <p className="text-sm uppercase">{time}</p>
        <p className="font-semibold">{days}</p>
        <div>
          <h3 className="flex items-center justify-between font-semibold">
            {title}{" "}
            <span className="text-icon-default">
              <HiArrowUpRight />
            </span>
          </h3>
          <p className="mb-4 w-[90%] text-dark-secondary">{description}</p>
          {status === "cta" && (
            <Button type="secondary" size="small">
              <span className="flex items-center gap-3">
                Button CTA <HiArrowUpRight />
              </span>
            </Button>
          )}{" "}
          {status === "completed" && (
            <Button type="secondary" size="small">
              <span className="flex items-center gap-3">
                View Highlights <HiArrowUpRight />
              </span>
            </Button>
          )}
          {status === "ongoing" && (
            <Link className="text-sm font-semibold text-primary-600-link">
              Register
            </Link>
          )}
          {status === "closed" && (
            <p className="text-sm font-semibold text-error">Closed</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventsPageCardItems;
