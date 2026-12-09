import { SwipeableDrawer } from "@mui/material";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import logoSmallLight from "/public/images/bintang-small-light.svg";
import SocialLinks from "../SocialLinks";
import { navItems } from "../../../data/content";

export default function Sidebar() {
  const [openSidebar, setOpenSidebar] = useState(false);

  const toggleSidebar = (open) => (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setOpenSidebar(open);
  };

  return (
    <div className="sidebar">
      <button
        type="button"
        aria-label="Open menu"
        className="lg:hidden"
        onClick={toggleSidebar(true)}
      >
        <FontAwesomeIcon icon={faBars} className="text-2xl px-2" />
      </button>
      <SwipeableDrawer
        anchor="left"
        open={openSidebar}
        onClose={toggleSidebar(false)}
        onOpen={toggleSidebar(true)}
        PaperProps={{
          sx: { width: "70%" },
          style: { backgroundColor: "transparent" },
          elevation: 0,
        }}
      >
        <div className="container-page py-6 bg-primary-main h-full rounded-tr-[24px]">
          <div className="grid gap-y-12">
            <div className="flex items-center justify-between">
              <Image
                src={logoSmallLight}
                width={35}
                height={35}
                alt="bintang-logo"
              />
              <button
                type="button"
                aria-label="Close menu"
                onClick={toggleSidebar(false)}
              >
                <FontAwesomeIcon
                  icon={faTimes}
                  className="text-3xl text-primary-light"
                />
              </button>
            </div>
            <nav className="menu grid gap-y-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={toggleSidebar(false)}
                  className="font-bebasNeue font-normal text-4xl text-primary-light"
                >
                  {item.label.toUpperCase()}
                </a>
              ))}
            </nav>
            <SocialLinks />
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
}
