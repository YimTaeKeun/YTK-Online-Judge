import styled, { keyframes } from "styled-components"
import Header from "../components/Header"
import Footer from "../components/Footer"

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

const downToUp = keyframes`
    from{
       transform: translateY(100px);
       opacity: 0;
    }

    to{
        transform: translateY(0);
       opacity: 1;
    }
`

const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-image: linear-gradient(to right, #DA4453 0%, #c96c1f 50%, #c42096 100%);
    background-size: 400% 400%;
    background-attachment: fixed;
    /* background-image: linear-gradient(to right, #DA4453 0%, #89216B 100%); */
    animation-name: ${moveGradient};
    animation-duration: 15s;
    /* 무한 반복 */
    animation-iteration-count: infinite;
    /* 끝나면 반대로 */
    animation-direction: alternate;

    /* padding-bottom: 20%; */
`

const BodyContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    /* padding-bottom: 25%; */
    /* padding-top: 10%; */
    flex: 1;
`
const ThreeTextContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`

const Text = styled.div`
    font-size: 20px;
    font-weight: 400;
    animation-name: ${downToUp};
    animation-duration: 1s;
    font-family: "Dancing Script", cursive;
`

const MarginBox = styled.div`
    margin: 30px;
`

const MainTitle = styled.p`
    font-size: 60px;
    font-weight: 700;
    animation-name: ${downToUp};
    animation-duration: 1s;
    animation-delay: 3s;
    animation-fill-mode: backwards;
    font-family: 'Dancing Script', cursive;
`

const TransButton = styled.button`
    background-color: transparent;
    border-radius: 20px;
    height: 50px;
    width: 60%;
    border: 1px solid black;
    cursor: pointer;
    font-size: 15px;
    font-weight: 500;
    animation-name: ${downToUp};
    animation-duration: 1s;
    animation-fill-mode: backwards;
     box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 2px 2px rgba(0, 0, 0, 0.23);

    &:hover{
        transform: translateY(-2px);
    }
`


const MainScreen = () => {
    return <MainContainer className="MainContainer">
        <Header/>
        <BodyContainer>
            <ThreeTextContainer>
                <Text>끝없는 문제</Text>
                <MarginBox></MarginBox>
                <Text style={{animationDelay: "1s", animationFillMode: "backwards"}}>끝없는 도전</Text>
                <MarginBox></MarginBox>
                <Text style={{animationDelay: "2s", animationFillMode: "backwards"}}>끝없는 성장</Text>
            </ThreeTextContainer>
            <MainTitle>ytk Oline Judge</MainTitle>
            <TransButton style={{animationDelay: "4s"}}>문제 풀러 가기</TransButton>
        </BodyContainer>
        {/* <Footer/> */}
    </MainContainer>
}

export default MainScreen