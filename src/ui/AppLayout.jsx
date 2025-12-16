import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className="grid grid-cols-1">
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
