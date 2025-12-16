import List from "../HomePageUIs/List";

function SignupSectionDescItem1() {
  return (
    <div className="space-y-7">
      <h2>Become part of Jigawa's growing digital community.</h2>
      <div className="flex flex-col gap-14">
        <p className="md:text-xl">
          Connect with innovators, entrepreneurs, and change-makersshaping
          jigawa's digital future.
        </p>
        <List />
      </div>
    </div>
  );
}

export default SignupSectionDescItem1;
