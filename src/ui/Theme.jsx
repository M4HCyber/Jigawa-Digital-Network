// import { useState } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useApp } from "../../context/AppContext";
function Theme() {
  const { isDark, dispatch } = useApp();

  const handleClick = () => dispatch({ type: "app/dark", payload: !isDark });
  return (
    <div
      onClick={handleClick}
      className={` ${isDark ? "flex-start" : "flex-end"} flex h-[2.5rem] items-center gap-1 rounded-2xl border-[1px] border-border-subtle bg-bg-grey-50 px-0.5 text-xl`}
    >
      <button
        className={`${isDark ? "bg-primary text-white-foreground" : ""} cursor-pointer rounded-round p-2 transition duration-500`}
      >
        <HiOutlineSun />
      </button>
      <button
        className={`${!isDark ? "bg-primary text-white-foreground" : ""} cursor-pointer rounded-round p-2 transition duration-500`}
      >
        <HiOutlineMoon />
      </button>
    </div>
  );
}

export default Theme;
