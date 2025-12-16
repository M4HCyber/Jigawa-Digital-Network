import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router-dom";

function PagesCardItem({ service }) {
  const { icon: Icon, title, description } = service;
  return (
    <div className="space-y-3">
      <div className="inline-block rounded-[10px] border-[1px] border-border-subtle bg-bg-grey-50 p-2 text-xl">
        <Icon />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p>{description}</p>
      <Link
        to=""
        className="ml-3 flex items-center gap-2 text-sm font-semibold text-primary hover:tracking-wide hover:text-primary-hover"
      >
        Explore
        <span>
          <HiArrowRight />
        </span>
      </Link>
    </div>
  );
}

export default PagesCardItem;
