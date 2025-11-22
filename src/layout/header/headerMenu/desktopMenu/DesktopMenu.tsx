import React from "react";
import { Menu } from "../menu/Menu.tsx";
import { S } from "./../HeaderMenu_Styles.ts";
import { SocialLink } from "../../../../components/socialLink/SocialLink.tsx";
import { FlexWrapper } from "../../../../components/FlexWrapper.ts";

export const DesktopMenu: React.FC = () => {
  return (
    <S.DesktopMenu>
      <FlexWrapper gap={"50px"} wrap={"wrap"} >
        <Menu />
        <SocialLink />
      </FlexWrapper>
    </S.DesktopMenu>
  );
};
