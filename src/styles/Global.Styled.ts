import { createGlobalStyle } from "styled-components";
import { theme } from "./Theme";

export const GlobalStyled = createGlobalStyle`
*,
*::before,
*::after {
margin:0;
padding: 0;
box-sizing: border-box
}

body {
  line-height: 1.2;
  color: ${theme.colors.font};
  margin: 0;
  font-family: "Poppins", "Josefin Sans", -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
  sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
    min-width: 360px;
}

a {
text-decoration: none;
color: ${theme.colors.font};
cursor: pointer;
}

ul{
list-style: none;
}

button {
background-color: unset;
border: none;
cursor: pointer;
color: ${theme.colors.font};
}

section {
padding: 50px 0;
    @media ${theme.media.mobile} {
        padding: 80px 0;
    }
}


 section {
 background-color: ${theme.colors.primaryBg};
}

h3 {
  font-family: "Josefin Sans",sans-serif;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 1px;
}

p {
  font-weight: 400;
  font-size: 14px;
  line-height: 1.4;
}
`