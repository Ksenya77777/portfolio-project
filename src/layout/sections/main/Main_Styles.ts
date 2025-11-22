import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";
import {font} from "../../../styles/Common.ts";
import { HelloAnimation } from "../../../styles/animations/Animations.tsx";
import abstract from "../../../assets/images/Abstract.svg";
import { FlexWrapper } from "../../../components/FlexWrapper.ts";


const Main = styled.section`
    min-height: 100vh;
    display: flex;
    align-items: center;
    overflow-x: clip;
    padding-top: 130px;
    // margin-bottom: 150px;

    @media ${theme.media.tablet} {
        padding-top: 130px;
        ${FlexWrapper} {
            flex-direction: column-reverse;
            justify-content: center;
        }
    }
    @media ${theme.media.mobile} {
        padding-top: 130px;
        //padding-bottom: 170px;
    }
`

const MainText = styled.p`
    ${font({weight: 700, Fmax: 58, Fmin: 36})}
    letter-spacing: -0.02em;
    color: ${theme.colors.mainText};
    display: flex;
    align-items: flex-start;
    
    span {
        display: inline-block;
        animation: ${HelloAnimation} 1s linear infinite alternate;
    }
`

const Name = styled.p`
    display: flex;
    align-items: flex-start;
    ${font({weight: 700, Fmax: 58, Fmin: 36 })}
    letter-spacing: -0.02em;
    background: linear-gradient(90deg, #13b0f5 2.6%, #e70faa 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
`

const MainTitle = styled.h2`
    ${font({weight: 700, Fmax: 58, Fmin: 36, })}
    letter-spacing: -0.02em;
    color: ${theme.colors.mainText};
    
    p {
        display: none;
    }
`

const Photo = styled.img`
    border-radius: 230px;
    width: 349px;
    height: 349px;
    display: flex;
    object-fit: cover;

    @media ${theme.media.tablet} {
        width: 300px;
        height: 300px;
    }
`

const PhotoWrapper = styled.div`
    padding: 10px;
    margin-right: 50px;
    background: linear-gradient(0deg, #13b0f5 0%, #e70faa 100%);
    border-radius: 230px;
    position: relative;
    
    &::after {
        content: '';
        display: inline-block;
        position: absolute;
        width: 630px;
        height: 630px;
        bottom: -130px;
        right: -150px;
        background: linear-gradient(to right, #13b0f5, #e70faa);
        -webkit-mask-image: url("${abstract}");
        mask-image: url("${abstract}");
        mask-repeat: no-repeat;
        mask-size: cover;
        opacity: 0.9;
        
    }
    @media ${theme.media.tablet} {
        margin: 0 0 60px
    }
`

const MainTextWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;

    @media ${theme.media.tablet} {
        // align-self: flex-end;
        margin-top: 90px;
    }
       
        `

export const S = {
    Main,
    MainText,
    Name,
    MainTitle,
    Photo,
    PhotoWrapper,
    MainTextWrapper,
}