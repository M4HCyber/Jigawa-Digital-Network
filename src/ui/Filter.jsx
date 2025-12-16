import DropDownFilter from "./DropDownFilter";
import Toggler from "./Toggler";

function Filter() {
  return (
    <div className="flex gap-4 sm:justify-end">
      <DropDownFilter />
      <Toggler />
    </div>
  );
}

export default Filter;
