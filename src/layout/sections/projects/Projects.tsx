import {SectionTitle} from "../../../components/SectionTitle.ts";
import {FlexWrapper} from "../../../components/FlexWrapper.ts";
import {Container} from "../../../components/Container.ts";
import {S} from "./Projects_Styles.ts";
import {AnimatePresence, motion} from "framer-motion"
import imgProject1 from "../../../assets/images/proj-1.webp";
import imgProject2 from "../../../assets/images/proj-2.webp";
import imgProject3 from "../../../assets/images/proj-3.webp";
import imgProject4 from "../../../assets/images/proj-4.webp";
import imgProject5 from "../../../assets/images/proj-5.webp";
import imgProject6 from "../../../assets/images/proj-6.webp";
import { Project } from "./projects/Project.tsx";
import { Fade } from "react-awesome-reveal";
import { TextTitle } from "../../../components/TextTitle.ts";








const projectItems = [
    {
        src: imgProject1,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 1,
    },
    {
        src: imgProject2,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 2,
    },
    {
        src: imgProject3,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 3,
    },
    {
        src: imgProject4,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 4,
    },
    {
        src: imgProject5,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 5,
    },
    {
        src: imgProject6,
        title: 'Project Tile goes here',
        textContent: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
        textStack: 'HTML , JavaScript, SASS, React',
        id: 6,
    },
];
export const Projects: React.FC = () => {

    return (
        <S.Projects id={"projects"}>
            <Container>
            <Fade damping={0.5} direction={"down"}>
                    <SectionTitle>Projects</SectionTitle>
                    <TextTitle>Things I’ve built so far</TextTitle>
                </Fade>
                <Fade cascade={true} damping={0.2}>
                <FlexWrapper justify={"center"} wrap={"wrap"} gap={"35px"}>
                    <AnimatePresence>
                        {projectItems.map((item) => {
                            return (
                                <motion.div style={{width: '330px', flexShrink: '1', maxWidth: '540px'}}
                                            initial={{opacity: 0}}
                                            animate={{opacity: 1}}
                                            exit={{opacity: 0}}
                                            key={item.id}
                                            layout
                                >
                                    <Project
                                        key={item.id}
                                        title={item.title}
                                        text={item.textContent}
                                        textStack={item.textStack}
                                        src={item.src}
                                        textContent={item.textContent}
                                    />
                                </motion.div>

                            )
                        })}
                    </AnimatePresence>
                </FlexWrapper>
                </Fade>
            </Container>
        </S.Projects>
    );
};


