import React from "react";

type Props = {};

const Header = (props: Props) => {
  return (
    <div className="bg-primary flex justify-between">
      <header className="flex justify-between py-6 px-4 w-full">
        <h1 className="text-white text-3xl">TruckMate</h1>
        <h1 className="text-white text-3xl text-medium">
          Trip Planner & ELD Logs
        </h1>
        <div>
          <h1 className="text-white text-xl text-medium">Profile</h1>
        </div>
      </header>
    </div>
  );
};

export default Header;
