import styled from "styled-components";
import { theme } from "../styles/Theme";
import {font} from "../styles/Common.ts";


export const SectionTitle = styled.h2`
    ${font({family: "'Josefin Sans', sans-serif", weight: 700,  Fmax: 48, Fmin: 30})};
    // margin-bottom: 90px;
    text-align: center;
    letter-spacing: 5px;
    
        
        @media ${theme.media.mobile} {
            bottom: -24px;
        }
    }
`;