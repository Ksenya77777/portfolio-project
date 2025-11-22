import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import {S} from "./Slider_Styles";
import "./../../styles/slider.css"

export type SliderPropsType = {
    text: string
    userName: string
}

const Slide = (props:SliderPropsType  ) => {
    return (
        <S.Slide>
            <S.Text>
                {props.text}
            </S.Text>
            <S.Name>{props.userName}</S.Name>
        </S.Slide>
    )
}
const items = [
    <Slide text={'This is sample project description random things are here in\n' +
        '                description This is sample project lorem ipsum generator for dummy\n' +
        '                content'} userName={'Иван Иванов'}/>,
    <Slide text={'This is sample project description random things are here in\n' +
        '                description This is sample project lorem ipsum generator for dummy\n' +
        '                content'} userName={'Петр Петров'}/>,
    <Slide text={'This is sample project description random things are here in\n' +
        '                description This is sample project lorem ipsum generator for dummy\n' +
        '                content'} userName={'Николай Николаевич'}/>
];

export const Slider = () => (
    <S.Slider>
        <AliceCarousel
            mouseTracking
            items={items}
        />
    </S.Slider>
);



