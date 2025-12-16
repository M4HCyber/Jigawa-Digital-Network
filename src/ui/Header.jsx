import NavLinks from "./NavLinks";
import Input from "./Input";
import Button from ".//Button";
import Theme from "./Theme";
import Logo from "./Logo";
import { HiMiniBars3, HiXMark } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
// import { useState } from "react";

function Header({ type }) {
  const { isMobileNavOpen, dispatch } = useApp();
  if (type === "logoAndToggler") {
    return (
      <header className="align-center max-md: flex justify-between border-b-[1px] border-border-subtle px-5 py-3 font-semibold md:px-20">
        <Link to="/home">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          <Theme />
          <span className="hidden cursor-pointer text-4xl font-bold text-primary-600-link max-md:flex">
            <HiMiniBars3 />
          </span>
        </div>
      </header>
    );
  }
  return (
    <header className="align-center max-md: flex justify-between border-b-[1px] border-border-subtle px-5 py-3 font-semibold md:flex-col md:px-20 lg:flex-row">
      <div className="flex items-center gap-10">
        <Link to="/home">
          <Logo />
        </Link>
        <NavLinks />
      </div>
      <div className="align-center flex justify-center gap-2">
        <Theme />
        <Input />
        <Button type="hidden" to="/signup">
          Join Network
        </Button>
        <span className="cursor-pointer text-4xl font-bold text-primary-600-link max-md:flex md:hidden">
          <button
            onClick={() =>
              dispatch({ type: "app/openNav", payload: !isMobileNavOpen })
            }
            className="item-center flex transition-all"
          >
            {!isMobileNavOpen ? <HiMiniBars3 /> : <HiXMark />}
          </button>
        </span>
      </div>
    </header>
  );
}

export default Header;
