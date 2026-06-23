import styled, {keyframes} from "styled-components"
import Header from "../components/Header"
import kakaoLoginImg from "../assets/kakao_login_button_img.png"
import naverLoginImg from "../assets/naver_login_button_img.png"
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
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`

export const Divider = styled.div`
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #D4AF37, transparent);
  margin: 1rem 0;
`

const LoginContainer = styled.div`
    gap: 2rem;
    padding: 3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 0px solid black;
    box-shadow: 0 12px 40px rgba(15, 23, 42, 0.15);
    background-color: white;
    border-radius: 16px;
    border: 1px solid orange;
    width: 100%;
    max-width: 420px;
    animation: ${downToUp} 0.5s ease-out;
`

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 800;
  color: #0F172A;
  margin: 0;
  text-align: center;
  letter-spacing: -0.5px;
  
`

const ImgButton = styled.img`
    cursor: pointer;
    width: 100%;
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


const LoginScreen = () => {
    
    return <MainContainer>
        <Header />
        <BodyContainer>
            <LoginContainer>
                <Title>로그인/회원가입</Title>
                <Divider/>
                <ImgButton
                src={kakaoLoginImg} alt="카카오 로그인"
                />
                <ImgButton
                src={naverLoginImg} alt="네이버 로그인"
                />
            </LoginContainer>
        </BodyContainer>
    </MainContainer>
}

export default LoginScreen