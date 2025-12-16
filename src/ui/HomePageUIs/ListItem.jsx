import { HiOutlineCheck } from "react-icons/hi2";

function ListItem({ children }) {
  return (
    <li className="flex items-center gap-4">
      <span className="rounded-[5px] bg-bg-grey-100 p-1 text-primary">
        <HiOutlineCheck />
      </span>
      {children}
    </li>
  );
}

export default ListItem;
