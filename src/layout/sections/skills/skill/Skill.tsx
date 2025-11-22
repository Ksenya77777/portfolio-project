import {S} from "../Skills_Styles.ts";
import { Icon } from "../../../../components/icon/Icon";
import { FlexWrapper } from "../../../../components/FlexWrapper.ts";
import { theme } from "../../../../styles/Theme.ts";


type SkillPropsType = {
  iconId: string;
  textTitle: string,
  width: string,
  height: string,
  viewBox: string,
  fill?: string,
};

export const Skill = (props: SkillPropsType) => {
  return (
    <S.Skill>
      <FlexWrapper direction={"column"} align={"center"}>
        {/* <S.IconWrapper> */}
        <Icon iconId={props.iconId} width={props.width} height={props.height} viewBox={props.viewBox} fill={theme.colors.menuItem} />
        {/* </S.IconWrapper> */}
        <S.SkillTitle>{props.textTitle}</S.SkillTitle>
      </FlexWrapper>
    </S.Skill>
  );
};


