import { Outlet } from "react-router";

function Home() {
  return (
    <div>
      <div>Home</div>
      <Outlet />
    </div>
  );
}

export default Home;