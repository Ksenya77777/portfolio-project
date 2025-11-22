import { SectionTitle } from "../../../components/SectionTitle.ts";
import { Button } from "../../../components/Button.ts";
import { Container } from "../../../components/Container.ts";
import { S } from "./Contacts_Styles";
import React, {ElementRef, useRef} from "react";
import emailjs from '@emailjs/browser';
import { Fade } from "react-awesome-reveal";
import { TextTitle } from "../../../components/TextTitle.ts";

export const Contact: React.FC = () => {
  const form = useRef<ElementRef<'form'>>(null);

  const sendEmail = (e: any) => {
    e.preventDefault();
    if (!form.current) return;

    emailjs
        .sendForm('service_xmdawpa', 'template_cqqvulg', form.current, {
          publicKey: 'YqpK8hV1J-3xx8ifK',
        })
        .then(
            () => {
              console.log('SUCCESS!');
            },
            (error) => {
              console.log('FAILED...', error.text);
            },
        );
    e.target.reset();
  };
  return (
    <S.Contacts id={"contact"}>
      <Container>
      <Fade damping={0.5} direction={"down"}>
                    <SectionTitle>Contact</SectionTitle>
                    <TextTitle>For any questions please mail me:</TextTitle>
                </Fade>
                <Fade damping={0.2} cascade={true}>
        <S.Form ref={form} onSubmit={sendEmail}>
          <S.Field required placeholder={"name"} name={"user_name"} />
          <S.Field required placeholder={"subject"} name={"subject"} />
            <S.Field required placeholder={"email"} name={"email"} />
          <S.Field required placeholder={"message"} as={"textarea"} name={"message"} />
          <Button type={"submit"}>Send message</Button>
        </S.Form>
        </Fade>
      </Container>
    </S.Contacts>
  );
};


