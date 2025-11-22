import { Menu } from "../menu/Menu.tsx";
import React, { useState } from "react";
import { S } from "./../HeaderMenu_Styles.ts";
import { SocialLink } from "../../../../components/socialLink/SocialLink.tsx";

export const MobileMenu: React.FC = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const onBurgerBtnClick = () => {
    setMenuIsOpen(!menuIsOpen);
  };

  return (
    <S.MobileMenu>
      <S.BurgerButton isOpen={menuIsOpen} onClick={onBurgerBtnClick}>
        <span></span>
      </S.BurgerButton>

      <S.MobileMenuPopup
        isOpen={menuIsOpen}
        onClick={() => {
          setMenuIsOpen(false);
        }}
      >
        <Menu click={onBurgerBtnClick} />
        <SocialLink />
      </S.MobileMenuPopup>
    </S.MobileMenu>
  );
};
