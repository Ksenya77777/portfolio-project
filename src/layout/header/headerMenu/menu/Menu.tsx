import React from "react";
import { S } from "./../HeaderMenu_Styles.ts";

const items = [
  { title: "Home", href: "home" },
  { title: "About", href: "about" },
  { title: "Tech Stack", href: "tech" },
  { title: "Projects", href: "projects" },
  { title: "Contact", href: "contact" },
];

type MobileMenuPropsType = {
  click?: () => void;
};

export const Menu: React.FC<MobileMenuPropsType> = ({ click }) => {
  return (
      <S.Menu>
        {items.map((item, index) => {
          return (
            <S.MenuItem key={index}>
              <S.NavLink
                to={item.href}
                onClick={click}
                smooth={true}
                activeClass="active"
                spy={true}
                offset={50}
              >
                {item.title}
              </S.NavLink>
            </S.MenuItem>
          );
        })}
      </S.Menu>
  );
};
