import {SectionTitle} from "../../../components/SectionTitle.ts";
import {TabMenu, TabStatusType} from "./tabMenu/TabMenu";
import {FlexWrapper} from "../../../components/FlexWrapper.ts";
import {Work} from "./work/Work";
import socialImg from "../../../assets/images/22.svg";
import timerImg from "../../../assets/images/23.svg";
import {Container} from "../../../components/Container.ts";
import {S} from "./Works_Styles";
import {useState} from "react";
import {AnimatePresence, motion} from "framer-motion"


// const tabsItems = ["ALL", "LANDING PAGE", "REACT", "SPA"];
const tabsItems: Array<{ title: string, status: TabStatusType }> = [
    {
        title: "ALL",
        status: "all"
    },
    {
        title: "LANDING PAGE",
        status: "landing"
    },
    {
        title: "REACT",
        status: "react"
    },
    {
        title: "SPA",
        status: "spa"
    },
]

const worksData = [
    {
        title: "Social Network",
        text:
            "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
        src: socialImg,
        type: "spa",
        id: 1,
    },
    {
        title: "Timer",
        text:
            "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",

        src: timerImg,
        type: "react",
        id: 2,
    }

]
export const Works: React.FC = () => {

    const [currentFilterStatus, setCurrentFilterStatus] = useState('all')

    let filteredWorks = worksData
    if (currentFilterStatus === "landing") {
        filteredWorks = worksData.filter(work => work.type === "landing")
    }
    if (currentFilterStatus === "react") {
        filteredWorks = worksData.filter(work => work.type === "react")
    }
    if (currentFilterStatus === "spa") {
        filteredWorks = worksData.filter(work => work.type === "spa")
    }

    function changeFilterStatus(value: TabStatusType) {
        setCurrentFilterStatus(value)
    }

    return (
        <S.Works id={"tech"}>
            <Container>
                <SectionTitle>My Works</SectionTitle>
                <TabMenu currentFilterStatus={currentFilterStatus} tabsItems={tabsItems}
                         changeFilterStatus={changeFilterStatus}/>
                <FlexWrapper justify={"space-between"} align={"flex-start"} wrap={"wrap"}>
                    <AnimatePresence>
                        {filteredWorks.map((work) => {
                            return (
                                <motion.div style={{width: '330px', flexGrow: '1', maxWidth: '540px'}}
                                            initial={{opacity: 0}}
                                            animate={{opacity: 1}}
                                            exit={{opacity: 0}}
                                            key={work.id}
                                            layout
                                >
                                    <Work
                                        key={work.id}
                                        title={work.title}
                                        text={work.text}
                                        src={work.src}
                                    />
                                </motion.div>

                            )
                        })}
                    </AnimatePresence>
                </FlexWrapper>
            </Container>
        </S.Works>
    );
};


