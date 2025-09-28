import React from "react";
import { Outlet } from "react-router-dom";

type Props = {};

const Layout = (props: Props) => {
  return (
    <main>
      <Outlet />
    </main>
  );
};

export default Layout;
