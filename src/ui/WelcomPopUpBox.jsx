import { HiOutlineUsers } from "react-icons/hi2";
import { Link } from "react-router-dom";

function WelcomPopUpBox() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-xl bg-white-foreground px-10 py-8 text-center">
      <span className="rounded rounded-round border-6 border-bg-grey-50 bg-bg-highlight p-2 text-2xl text-primary">
        <HiOutlineUsers />
      </span>
      <div>
        <h3 className="font-bold">Welcome to Jigawa Digital Network!</h3>
        <p className="text-sm">You're in. Pick a next step to get started.</p>
      </div>
      <div className="w-full">
        <div className="flex flex-col gap-3">
          <Link className="rounded-[4px] border-[1px] border-border-subtle px-4 py-1 text-sm">
            Explore Community
          </Link>{" "}
          <Link className="rounded-[4px] border-[1px] border-border-subtle px-4 py-1 text-sm">
            Register for Events
          </Link>{" "}
          <Link className="rounded-[4px] border-[1px] border-border-subtle px-4 py-1 text-sm">
            Explore Community
          </Link>
        </div>
      </div>
    </div>
  );
}

export default WelcomPopUpBox;
