import styled from "styled-components"
import { animation } from "./components"

export const GradientBackground = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-image: linear-gradient(135deg, #667eea 0%, #764ba2 40%, #f472b6 100%);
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