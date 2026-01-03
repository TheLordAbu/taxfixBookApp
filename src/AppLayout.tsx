import { Outlet } from "react-router";
import Navbar from "./components/Header/Navbar";
import { useAppSelector } from "./hooks/redux";

const AppLayout = () => {
  const { searchQuery } = useAppSelector((state) => state.search);
  return (
    <>
      <Navbar />
      <div
        className={
          searchQuery.length > 3
            ? "min-h-screen h-full w-full bg-black/50 fixed top-0 z-1"
            : ""
        }
      ></div>
      <main className="bg-taxfix h-screen">
        <Outlet />
      </main>
    </>
  );
};

export default AppLayout;
