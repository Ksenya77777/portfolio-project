import {Icon} from "../icon/Icon.tsx";
import styled from "styled-components";
import * as React from "react";
import iconsSprite from "../../assets/images/icons-sprite.svg";
import { theme } from "../../styles/Theme.ts";

export const SocialLink: React.FC = () => {


    return (
        <SocialLinkStyled>
            <a href="#">
                <Icon width={'32'} height={'32'} viewBox={'0 0 32 32'} iconId={"iconGitHub"} fill={theme.colors.mainText} />
            </a>

            <a href="#">
                <Icon width={'32'} height={'32'} viewBox={'0 0 32 32'}  iconId={"iconTwitter"} fill={theme.colors.mainText}/>
            </a>

            <a href="#">
                <Icon width={'32'} height={'32'} viewBox={'0 0 32 32'}  iconId={"iconLinkedid"} fill={theme.colors.mainText}/>
            </a>
        </SocialLinkStyled>
    );
};

const SocialLinkStyled= styled.div`
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    
    a {
        max-height: 32px;
        transition: ${theme.animation};
        
        &:hover {
            transform: scale(1.1) translateY(-2px);

            svg {
                fill: url(${iconsSprite}#grad1);
            }
        }
    }
`

