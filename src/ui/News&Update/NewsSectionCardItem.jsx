import { HiArrowUpRight } from "react-icons/hi2";

function NewsSectionCardItem({ newsupdate }) {
  const { imgUrl, date, title, description, userName, userImgUrl, userDate } =
    newsupdate;
  return (
    <div className="group cursor-pointer">
      <div className="w-full">
        <img src={imgUrl} alt={imgUrl} className="w-full rounded-xl" />
      </div>
      <div className="mt-5 space-y-1">
        <p className="text-sm uppercase">{date}</p>
        <h3 className="flex items-center justify-between font-semibold">
          {title}{" "}
          <span className="text-icon-default group-hover:translate-x-[1px] group-hover:text-primary-600-link">
            <HiArrowUpRight />
          </span>
        </h3>
        <p>{description}</p>

        <div className="flex items-center gap-3">
          <div>
            <img src={userImgUrl} alt={userImgUrl} />
          </div>
          <div>
            <p className="font-semibold">{userName}</p>
            <p className="text-sm uppercase">{userDate}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsSectionCardItem;
