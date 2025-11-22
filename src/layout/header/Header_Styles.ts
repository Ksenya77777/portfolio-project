import styled from "styled-components";
import { Container } from "../../components/Container";

const Header = styled.header`
    background-color: #191919;
    // padding: 20px 0;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 99999;
     overflow: clip;

      & > ${Container} {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 30px 35px;
    }
`;

export const S = {
    Header
}