import styled from "styled-components";
import { SectionTitle } from "../../../components/SectionTitle.ts";
import { Button } from "../../../components/Button.ts";
import { Container } from "../../../components/Container.ts";
import { FlexWrapper } from "../../../components/FlexWrapper.ts";
import React from "react";

export const Slogan: React.FC = () => {
  return (
    <StyledSlogan>
      <Container>
        <FlexWrapper direction={"column"} align={"center"}>
          <SectionTitle>Things I’ve built so far</SectionTitle>
          <Button>Hire me</Button>
        </FlexWrapper>
      </Container>
    </StyledSlogan>
  );
};

const StyledSlogan = styled.section`
  min-height: 30vh;
  background-color: #f3f0b0ff;
`;
