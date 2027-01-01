import { Suspense } from "react";
import Image from "next/image";
import CurrentDate from "./CurrentDate";
import NavLinks from "./NavLinks";

const Header = () => {
  return (
    <header>
      <div className="grid grid-cols-3 items-center">
        <div />
        <div className="flex items-center justify-center gap-2">
          <Image
            className="w-10 h-10"
            height={50}
            width={50}
            src={"/logo.webp"}
            alt="logo"
          ></Image>
          <div className="text-center">
            <h2>B&W News</h2>
            <CurrentDate />
          </div>
        </div>

        <div className="flex gap-2 justify-self-end">
          <button className="btn">sign in</button>
          <button className="btn bg-red-700 text-white">sign up</button>
        </div>
      </div>
      <Suspense fallback={<div className="h-6 mt-5" />}>
        <NavLinks />
      </Suspense>
    </header>
  );
};

export default Header;
