import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";

const Contacts = styled.section`
    position: relative
     min-height: 100%;
    padding-top: 200px;
    `;
const Form = styled.form`
  max-width: 540px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    margin: 0 auto 80px;
    
    textarea {
        resize: none;
        height: 155px;
    }
`;
const Field = styled.input`
  width: 100%;
  border: 1px solid ${theme.colors.titleText};
  background-color: transparent;
  padding: 10px 15px;

  font-family: Poppins, sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 1.44444;
    color: ${theme.colors.titleText};

  &::placeholder {
  color: ${theme.colors.titleText};
  text-transform: capitalize;
  }

   &:focus-visible {
        outline: none;
    }
  
`;

export const S = {
    Contacts,
    Form,
    Field,
}