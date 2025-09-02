import { Outlet } from "react-router-dom";
import NavLinks from "./NavLinks";
import Input from "./Input";
import Button from "./Button";
import Theme from "./Theme";

function AppLayout() {
  return (
    <>
      <header className="align-center flex justify-center">
        <NavLinks />
        <div className="align-center flex justify-center gap-2">
          <Theme />
          <Input />
          <Button />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default AppLayout;
