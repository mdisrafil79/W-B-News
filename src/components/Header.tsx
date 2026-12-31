import Image from "next/image";
import NavLinks from "./NavLinks";

const Header = () => {
  const date = new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
  });

  return (
    <header>
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <Image
            className="w-10 h-10"
            height={50}
            width={50}
            src={"/logo.webp"}
            alt="logo"
          ></Image>
          <div>
            <h2>B&W News</h2>
            <p>{date}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn">sign in</button>
          <button className="btn bg-red-700 text-white">sign up</button>
        </div>
      </div>
      <NavLinks />
    </header>
  );
};

export default Header;
