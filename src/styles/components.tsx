import styled, {keyframes} from "styled-components"

export const ImgButton = styled.img`
    cursor: pointer;
    width: 90%;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1);
    border: none;

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
      filter: brightness(1.05);
    }

    &:active {
      transform: translateY(-1px);
    }
`

const moveGradient = keyframes`
    from{
        background-position: 0% 50%;
    }
    50%{
        background-position: 100% 50%;
    }
    to{
        background-position: 0% 50%;
    }
`

const slideUp = keyframes`
    from{
       transform: translateY(100px);
       opacity: 0;
    }

    to{
        transform: translateY(0);
       opacity: 1;
    }
`

export const animation = {
    gradient: moveGradient,
    slideUp: slideUp
}