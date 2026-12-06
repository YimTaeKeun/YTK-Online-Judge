import styled from "styled-components"
import Header from "../components/Header"
import { animation } from "../styles/components"
import { useNavigate } from "react-router-dom"
import { GradientBackground } from "../styles/GradientBackgrond"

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

const Box = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border: 1px solid gray;
    border-radius: 15px;
    padding: 40px 20px;
    width: 60%;
    box-shadow: 10px 10px 5px rgba(0, 0, 0, 0.3), 0 5px 2px rgba(0, 0, 0, 0.23);

    
    @media (max-width: 800px) {
        width: 100%;
    }

`

const Text = styled.div`
    font-size: 20px;
    font-weight: 400;
    color: black;
    animation-name: ${animation.slideUp};
    animation-duration: 1s;
    font-family: "Dancing Script", cursive;
`

const MarginBox = styled.div`
    margin: 30px;
    @media (max-width: 480px) {
        margin: 10px;
    }
`

const MainTitle = styled.p`
    text-align: center;
    font-size: 60px;
    font-weight: 700;
    color: black;
    animation-name: ${animation.slideUp};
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
    border: 1px solid gray;
    cursor: pointer;
    font-size: 15px;
    font-weight: 500;
    animation-name: ${animation.slideUp};
    animation-duration: 1s;
    animation-fill-mode: backwards;
    color: black;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 2px 2px rgba(0, 0, 0, 0.23);

    &:hover{
        transform: translateY(-2px);
    }
`


const MainScreen = () => {

    const navigate = useNavigate()

    return <GradientBackground className="MainContainer">
        <Header/>
        <BodyContainer>
            <Box>
                <ThreeTextContainer>
                    <Text>끝없는 문제</Text>
                    <MarginBox></MarginBox>
                    <Text style={{animationDelay: "1s", animationFillMode: "backwards"}}>끝없는 도전</Text>
                    <MarginBox></MarginBox>
                    <Text style={{animationDelay: "2s", animationFillMode: "backwards"}}>끝없는 성장</Text>
                </ThreeTextContainer>
                <MainTitle>ytk Oline Judge</MainTitle>
                <TransButton style={{animationDelay: "4s"}} onClick={() => navigate('/problems')}>문제 풀러 가기</TransButton>
            </Box>
            
        </BodyContainer>
    </GradientBackground>
}

export default MainScreen