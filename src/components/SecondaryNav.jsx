import { NavLink } from "react-router-dom";

const SecondaryNav = () => {
  return (
    <div className="flex">
      <SecondaryNavItem
        category={"Men's Clothing"}
        to={"/category/Men's Clothing"}
      />
      <SecondaryNavItem category={"Jewelery"} to={"/category/Jewelery"} />
      <SecondaryNavItem category={"Electronics"} to={"/category/Electronics"} />
      <SecondaryNavItem
        category={"Women's Clothing"}
        to={"/category/Women's Clothing"}
      />
    </div>
  );
};

export const SecondaryNavItem = ({ category, to }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `py-3 mx-5 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-0.5 after:bg-black after:transition-all after:duration-300 ${
          isActive ? "after:absolute after:content-[''] after:bottom-0 after:left-0 after:w-full after:h-0.5" : ""
        }`
      }
    >
      {category}
    </NavLink>
  );
};
export default SecondaryNav;
