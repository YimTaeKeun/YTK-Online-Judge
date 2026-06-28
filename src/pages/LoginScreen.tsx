import styled from "styled-components"
import Header from "../components/Header"
import kakaoLoginImg from "../assets/kakao_login_button_img.png"
import naverLoginImg from "../assets/naver_login_button_img.png"
import { ImgButton, animation } from "../styles/components"
import { useUser } from "../contexts/UserContext"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"


const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    background-image: linear-gradient(to right, #DA4453 0%, #c96c1f 50%, #c42096 100%);
    background-size: 400% 400%;
    background-attachment: fixed;
    /* background-image: linear-gradient(to right, #DA4453 0%, #89216B 100%); */
    animation-name: ${animation.gradient};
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
    animation: ${animation.slideUp} 0.5s ease-out;
`

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 800;
  color: #0F172A;
  margin: 0;
  text-align: center;
  letter-spacing: -0.5px;
  
`

const navigateToKakaoLogin = () => {
    const kakaoRestApiKey = import.meta.env.VITE_KAKAO_API_KEY
    const kakaoCallbackUrl = import.meta.env.VITE_KAKAO_REDIRECT_URI
    const KAKAO_AUTH_URL = `https://kauth.kakao.com/oauth/authorize?client_id=${kakaoRestApiKey}&redirect_uri=${kakaoCallbackUrl}&response_type=code`;
    window.location.href = KAKAO_AUTH_URL;
}

const navigateToNaverLogin = () => {
    const naverApiKey = import.meta.env.VITE_NAVER_CLIENT_ID
    const naverCallbackUrl = import.meta.env.VITE_NAVER_REDIRECT_URI
    const NAVER_AUTH_URL = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${naverApiKey}&redirect_uri=${naverCallbackUrl}&state=ytkoj`;
    window.location.href = NAVER_AUTH_URL;
}

const LoginScreen = () => {
    const { isLoggedIn } = useUser()

    const navigate = useNavigate()

    useEffect(() => {
        if(isLoggedIn) navigate('/')
    }, [isLoggedIn])
    
    return <MainContainer>
        <Header />
        <BodyContainer>
            <LoginContainer>
                <Title>로그인/회원가입</Title>
                <Divider/>
                <ImgButton
                src={kakaoLoginImg} alt="카카오 로그인"
                onClick={navigateToKakaoLogin}
                />
                <ImgButton
                src={naverLoginImg} alt="네이버 로그인"
                onClick={navigateToNaverLogin}
                />
            </LoginContainer>
        </BodyContainer>
    </MainContainer>
}

export default LoginScreen