import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";
import {FlexWrapper} from "../../../components/FlexWrapper.ts";

const Skill = styled.div`
    width: calc(100% / 6 - 20px); /* 6 колонок с отступами */
    min-width: 150px;
    max-width: 180px;
    padding: 30px 10px;
    box-sizing: border-box;

    @media ${theme.media.tablet} {
        width: calc(100% / 4 - 20px); /* 4 колонки на планшете */
        min-width: 140px;
        padding: 25px 10px;
    }

    @media ${theme.media.mobile} {
        width: calc(100% / 3 - 20px); /* 3 колонки на мобильном */
        min-width: 100px;
        padding: 20px 5px;
    }
`;

const IconWrapper = styled.div`
  position: relative;

  &::before {
    content: "";
    display: inline-block;
    width: 80px;
    height: 80px;
    background: rgba(255, 255, 255, 0.1);
    transform: rotate(45deg) translate(-50%, -50%);

    position: absolute;
    top: 50%;
    left: 50%;
    transform-origin: top left;
  }
`;

 const SkillTitle = styled.h3`
     margin-top: 15px;
     text-transform: uppercase;
     font-family: 'Josefin Sans', sans-serif;
     font-weight: 700;
     font-size: 16px;
     letter-spacing: 1px;
     text-align: center;
     line-height: 1.2;
     
     @media ${theme.media.tablet} {
         font-size: 12px;
         margin: 15px 0 8px;
     }
     
     @media ${theme.media.mobile} {
         font-size: 10px;
         margin: 10px 0 5px;
     }
 `;
 
const SkillText = styled.p`
  text-align: center;
    font-weight: 400;
    font-size: 14px;
    line-height: 1.4;
`;

const Skills = styled.section`
    position: relative;
    
    ${FlexWrapper} {
        max-width: 1100px;
        margin: 0 auto;
        gap: 20px;
        
        @media ${theme.media.tablet} {
            align-items: center;
            justify-content: center;
        }
    }
`;


export const S = {
    Skill,
    IconWrapper,
    SkillTitle,
    SkillText,
    Skills
}