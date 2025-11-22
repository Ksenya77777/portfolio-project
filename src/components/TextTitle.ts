import styled from "styled-components";
import { theme } from "../styles/Theme";
import { font } from "../styles/Common";


export const TextTitle = styled.p`
    ${font({weight: 400, Fmax: 32, Fmin: 22 })}
    
    text-align: center;
    color: ${theme.colors.titleDescription};
    margin-top: 50px;
    margin-bottom: 113px;

    @media ${theme.media.tablet} {
        margin-top: 40px;
        margin-bottom: 80px;
    }
`