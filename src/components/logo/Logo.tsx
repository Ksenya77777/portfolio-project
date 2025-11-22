import styled from "styled-components";
import LogoPavan  from "../../assets/images/LogoPavan.png";
import {animateScroll as scroll} from "react-scroll";
import { waveAnimation } from "../../styles/animations/Animations";
import { theme } from "../../styles/Theme";

export const Logo: React.FC = () => {
    return (
        <StyledLogo>
        <a onClick={()=> {scroll.scrollToTop()}}>
                <img src={LogoPavan} alt="Logo Pavan" />
        </a>
        </StyledLogo>
    )
}

const StyledLogo = styled.p`
    cursor: pointer;
    animation: ${waveAnimation} ${theme.animation.animationWave};
`
