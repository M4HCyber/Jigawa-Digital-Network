import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

function NewsPagination() {
  return (
    <div className="flex w-full justify-end gap-3">
      <button className="flex items-center gap-2 rounded-[4px] px-4 py-1 hover:bg-primary-600-link hover:text-white-foreground">
        <span>
          <HiChevronLeft />
        </span>{" "}
        Previous
      </button>
      <button className="flex items-center gap-2 rounded-[4px] px-4 py-1 hover:bg-primary-600-link hover:text-white-foreground">
        Next{" "}
        <span>
          <HiChevronRight />
        </span>
      </button>
    </div>
  );
}

export default NewsPagination;
