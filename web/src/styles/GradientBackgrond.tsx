import styled from "styled-components"
import { animation } from "./components"

export const GradientBackground = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-image: linear-gradient(
    135deg,
    #f7f5f2 0%,
    #eeeae5 40%,
    #faf9f7 100%
    );
    background-size: 400% 400%;
    background-attachment: fixed;
    /* background-image: linear-gradient(to right, #DA4453 0%, #89216B 100%); */
    animation-name: ${animation.gradient};
    animation-duration: 15s;
    /* 무한 반복 */
    animation-iteration-count: infinite;
    /* 끝나면 반대로 */
    animation-direction: alternate;
    
    
`