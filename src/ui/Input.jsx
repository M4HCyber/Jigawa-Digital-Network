import { HiMagnifyingGlass } from "react-icons/hi2";

function Input() {
  return (
    // <div className="relative">
    //   <HiMagnifyingGlass className="text-gray absolute left-3 top-1/2 -translate-y-1/2 transform" />
    //   <input
    //     type="text"
    //     placeholder="search"
    //     className=""
    //   />
    // </div>
    <div className="relative">
      {/* Magnifying glass icon */}
      <HiMagnifyingGlass className="text-gray-400 absolute left-3 top-5 -translate-y-1/2 transform text-xl" />

      {/* Input field */}
      <input
        type="text"
        placeholder="Search..."
        className="h-[2.5rem] rounded-[10px] border-[1px] border-border-subtle px-10 font-figtree outline-none max-md:w-[150px]"
      />
    </div>
  );
}

export default Input;
