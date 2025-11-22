import {FlexWrapper} from "../../../components/FlexWrapper.ts";
import {SectionTitle} from "../../../components/SectionTitle.ts";
import {Skill} from "./skill/Skill";
import {Container} from "../../../components/Container.ts";
import {S} from "./Skills_Styles.ts";
import {Fade} from "react-awesome-reveal";
import { TextTitle } from "../../../components/TextTitle.ts";


const skillData = [
    {
        iconId: 'logoHtml',
        iconName: 'HTML5',
        width: '70px',
        height: '70px',
        viewBox: '0 0 120 120',
    },
    {
        iconId: 'logoCss',
        iconName: 'CSS3',
        width: '70px',
        height: '70px',
        viewBox: '0 0 120 119',
    },
    {
        iconId: 'logoJs',
        iconName: 'JavaScript',
        width: '70px',
        height: '70px',
        viewBox: '0 0 120 120',
    },
    {
        iconId: 'logoReact',
        iconName: 'React',
        width: '70px',
        height: '70px',
        viewBox: '0 0 113 101',
    },
    {
        iconId: 'logoRedux',
        iconName: 'Redux',
        width: '70px',
        height: '70px',
        viewBox: '0 0 105 100',
    },
    {
        iconId: 'logoBootstrap',
        iconName: 'Bootstrap',
        width: '70px',
        height: '70px',
        viewBox: '0 0 88 87',
    },
    {
        iconId: 'logoTailwind',
        iconName: 'Tailwind',
        width: '70px',
        height: '70px',
        viewBox: '0 0 131 131',
    },
    {
        iconId: 'logoSass',
        iconName: 'Sass',
        width: '70px',
        height: '70px',
        viewBox: '0 0 117 87',
    },
    {
        iconId: 'logoGitIcon',
        iconName: 'Git',
        width: '70px',
        height: '70px',
        viewBox: '0 0 105 105',
    },
    {
        iconId: 'logoGreensocs',
        iconName: 'GreenSocs',
        width: '70px',
        height: '70px',
        viewBox: '0 0 120 120',
    },
    {
        iconId: 'logoVSCode',
        iconName: 'VSCode',
        width: '70px',
        height: '70px',
        viewBox: '0 0 112 112',
    },
    {
        iconId: 'logoGithub',
        iconName: 'GitHub',
        width: '70px',
        height: '70px',
        viewBox: '0 0 88 87',
    },

]

export const Skills: React.FC = () => {
    return (
        <S.Skills id={'tech'}>
            <Container>
            <Fade damping={0.5} direction={"down"}>
                    <SectionTitle>My Tech Stack</SectionTitle>
                    <TextTitle>Technologies I’ve been working with recently</TextTitle>
                </Fade>
                <FlexWrapper wrap={"wrap"} justify={"center"}>
                <Fade cascade={true} damping={0.2} direction={"left"}>
                        {skillData.map((s, index) => {
                            return <Skill
                                key={index}
                                iconId={s.iconId}
                                textTitle={s.iconName}
                                width={s.width}
                                height={s.height}
                                viewBox={s.viewBox}/>
                        })}
                    </Fade>
                </FlexWrapper>
            </Container>
        </S.Skills>
    );
};


