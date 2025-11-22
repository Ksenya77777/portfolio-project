import styled from "styled-components";
import { theme } from "../styles/Theme.ts";

export const Container = styled.div`
max-width: 1330px;
width: 100%;
min-height: 100%;
padding: 0 35px;
margin: 0 auto;

@media ${theme.media.tablet} {
        padding: 0 15px;
    }
     
`