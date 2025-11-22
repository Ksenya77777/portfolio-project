import { FlexWrapper } from "../../components/FlexWrapper.ts";
import { S } from "./Footer_Styles.ts"
import { Container } from "../../components/Container.ts";
import { Logo } from "../../components/logo/Logo.tsx";
import { SocialLink } from "../../components/socialLink/SocialLink.tsx";
import { Menu } from "../header/headerMenu/menu/Menu.tsx";



export const Footer: React.FC = () => {
    return (
        <S.Footer>
            <Container>
                <FlexWrapper justify={"space-between"} align={"center"}>
                    <Logo />
                    <FlexWrapper justify={"flex-end"} align={"center"} gap={'30px'} wrap={'wrap'}>
                        <S.TextContact href={"tel:+91 12345 09876"}>+91 12345 09876</S.TextContact>
                        <S.TextContact href={"mailto:info@example.com"}>info@example.com</S.TextContact>
                        <SocialLink />
                    </FlexWrapper>
                </FlexWrapper>
                <FlexWrapper justify={"space-between"} align={"baseline"} wrap={"wrap"} gap={'20px'}>
                    <Menu />
                    <S.TextInfo>Designed and built by <span>Pavan MG</span> with <span>Love</span> & <span>Coffee</span></S.TextInfo>
                </FlexWrapper>
            </Container>
        </S.Footer>
    );
};


