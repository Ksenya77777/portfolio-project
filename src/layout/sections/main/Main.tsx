import photo from "../../../assets/images/photo.jpg";
import {FlexWrapper} from "../../../components/FlexWrapper.ts";
import {Container} from "../../../components/Container.ts";
import {S} from "./Main_Styles.ts"
import Typewriter from 'typewriter-effect';
import Tilt from 'react-parallax-tilt';

export const Main: React.FC = () => {
    return (
        <S.Main id={"home"}>
            <Container>
                <FlexWrapper align={"center"} justify={"space-between"} wrap={"wrap-reverse"}>
                    <S.MainTextWrapper>
                    <S.MainText>Hi <span>👋</span>,</S.MainText>
                    <S.MainText>My name is</S.MainText>
                    <S.Name>Pavan MG</S.Name>
                        <S.MainTitle>
                           <p>I build things for web</p>
                            <Typewriter
                                options={{
                                    strings: ['I build things for web',],
                                    autoStart: true,
                                    loop: true,
                                    delay: 50,
                                }}

                            />
                            </S.MainTitle>
                    </S.MainTextWrapper>
                    <Tilt className="parallax-effect-img"
                          tiltMaxAngleX={40}
                          tiltMaxAngleY={40}
                          perspective={800}
                          transitionSpeed={1500}
                          scale={1.1}
                          gyroscope={true}>
                    <S.PhotoWrapper>
                        <S.Photo src={photo} alt=""/>
                    </S.PhotoWrapper>
                    </Tilt>
                </FlexWrapper>
            </Container>
        </S.Main>
    );
};


