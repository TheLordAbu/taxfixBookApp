import { Outlet } from "react-router";
import { useMemo } from "react";
import Navbar from "./components/Header/Navbar";
import { useAppSelector } from "./hooks/redux";

const AppLayout = () => {
  const { searchQuery } = useAppSelector((state) => state.search);
  const overlayClassName = useMemo(
    () =>
      searchQuery.length > 3
        ? "min-h-screen h-full w-full bg-black/50 fixed top-0 z-1"
        : "",
    [searchQuery.length]
  );

  return (
    <>
      <Navbar />
      {overlayClassName && <div className={overlayClassName}></div>}
      <main className="bg-taxfix h-screen">
        <Outlet />
      </main>
    </>
  );
};

export default AppLayout;
