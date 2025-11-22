import {Logo} from "../../components/logo/Logo";
import {Container} from "../../components/Container.ts";
import {FlexWrapper} from "../../components/FlexWrapper.ts";
import {DesktopMenu} from "./headerMenu/desktopMenu/DesktopMenu.tsx";
import {MobileMenu} from "./headerMenu/modileMenu/MobileMenu";
import {S} from "./Header_Styles.ts";
import {useState, useEffect} from "react";




export const Header: React.FC = () => {

    const [width, setWidth] = useState(window.innerWidth);
    const breakpoint = 1050;

    useEffect(() => {
        window.addEventListener("resize", () => setWidth(window.innerWidth));
    }, []);


    return (
        <S.Header>
            <Container>
                <FlexWrapper justify={'space-between'} align={"center"} wrap={"wrap"}>
                    <Logo/>
                    {width < breakpoint ? <MobileMenu /> : <DesktopMenu />}
                </FlexWrapper>
            </Container>
        </S.Header>
    );
};


