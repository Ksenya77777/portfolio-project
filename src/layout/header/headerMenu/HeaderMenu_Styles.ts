import styled, {css} from "styled-components";
import {theme} from "../../../styles/Theme.ts";
import {Link} from "react-scroll";

// Menu

const Menu = styled.ul`
        display: flex;
        gap: 30px;
        flex-wrap: wrap;
`

const MenuItem = styled.li`
    // position: relative;


`;


const NavLink = styled(Link)`
    display: inline-block;
    font-family: "DM Sans", sans-serif;
    font-weight: 500;
    font-size: 20px;
    line-height: 1.3;
    text-align: center;
    color: ${theme.colors.menuItem};
    white-space: nowrap;
    cursor: pointer;
    transition: ${theme.animation.transition};

    &:hover, &.active {
        background: linear-gradient(90deg, #13b0f5 2.6%, #e70faa 100%);
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        transform: scale(1.07) translateY(-2px);
     
    }

    @media ${theme.media.tablet} {
        &:hover {
            transform: none;
            background: transparent;
            background-clip: unset;
            -webkit-background-clip: unset;
            -webkit-text-fill-color: unset;
        }
    }
`;


//Mobile
const MobileMenu = styled.nav`

`
const MobileMenuPopup = styled.div<{ isOpen: boolean }>`
    position: fixed;
    background-color: black;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    z-index: 50;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 40px;
    transform: translateY(-100%);
    transition: 1s ease-in-out;

   
    ul {
        display: flex;
        gap: 10px;
        justify-content: center;
        flex-direction: column;
        align-items: center;
        transition: 1s ease-in-out;
    }
    ${props => props.isOpen && css<{ isOpen: boolean }>`
        transform: translateY(0);
        & ul {
            gap: 30px;
        }
    `
    }
`

const BurgerButton = styled.button<{ isOpen: boolean }>`

    position: fixed;
    top: -100px;
    right: -100px;
    width: 200px;
    height: 200px;
    z-index: 90;


    span {
        display: block;
        width: 36px;
        height: 2px;
        background-color: white;
        position: absolute;
        left: 40px;
        bottom: 50px;


        ${props => props.isOpen && css<{ isOpen: boolean }>`
            background-color: rgba(255, 255, 255, 0);

        `}
        &::before {
            content: "";
            display: block;
            width: 36px;
            height: 2px;
            background-color: white;
            position: absolute;
            transform: translateY(-10px);

            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(-45deg) translateY(0);


            `}
        }


        &::after {

            content: "";
            display: block;
            width: 24px;
            height: 2px;
            background-color: white;
            position: absolute;
            transform: translateY(10px);
            z-index: 9999999999;

            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(45deg) translateY(0);

                width: 36px;

            `}

        }

    }


`
// Desktop

const DesktopMenu = styled.nav`
    ul {
        display: flex;
        gap: 50px;
        justify-content: flex-end;
        align-items: center;
        flex-wrap: wrap;
    }
`;


export const S = {
    Menu,
    NavLink,
    // Mask,
    MenuItem,
    MobileMenu,
    MobileMenuPopup,
    BurgerButton,
    DesktopMenu
}