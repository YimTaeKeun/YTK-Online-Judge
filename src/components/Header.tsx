import { useNavigate } from "react-router-dom"
import styled from "styled-components"
import { useUser } from "../contexts/UserContext"
import { useEffect } from "react"

// 해당 컴포넌트는 헤더를 위한 공간이 그리드로 구성되어 있다고 판단합니다.
// 이에따라 부모 컴포넌트의 높이 100%를 속성으로 가지도록 합니다.
const HeaderComponent = styled.div`
    height: 100%;
    width: 100%;
    display: grid;
    border-bottom: 1px solid black;
    /* 로고 (1), 메뉴 및 로그인 버튼 (5) */
    grid-template-columns: 1fr 5fr;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), 0 2px 2px rgba(0, 0, 0, 0.23);
`
const LogoBox = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`
const Logo = styled.p`
    margin: 0;
    padding: 10px;
    font-family: 'Dancing Script', cursive;
    font-size: 30px;
    font-weight: 700;
    text-align: center;
    cursor: pointer;
`

// 로고의 오른쪽 부분
const HeaderRightBox = styled.div`
    display: grid;
    grid-template-rows: 20px 1fr;
`

const UserInfoBox = styled.div`
    display: flex;
    flex-direction: row-reverse;
    padding-right: 8%;
`

const MenuBox = styled.div`
    display: flex;
`
const UqButton = styled.button`
    font-size: large;
    padding: 20px;
    margin: 2px;
    border: 0px;
    border-bottom: 1px solid black;
    background-color: transparent;
    cursor: pointer;
    &:hover{
        transform: translateY(-2px);
        opacity: 0.5;
        background-color: #a7a4a473;
    }
`

const LoginText = styled.p`
    text-decoration: underline;
    font-size: 15px;
    margin: 0;
    cursor: pointer;
`

const UserText = styled.p`
    font-size: 15px;
    margin: 0;
`

const Header = () => {
    const navigate = useNavigate()
    const {userName, isLoggedIn, hasHandle, logout} = useUser();
    useEffect(() => {
      if(isLoggedIn && !hasHandle) navigate("/set-handle")
    }, [isLoggedIn, hasHandle, navigate])

    return <HeaderComponent>
        <LogoBox>
            <Logo onClick={() => navigate('/')}>ytkoj</Logo>
        </LogoBox>
        
        <HeaderRightBox>
            <UserInfoBox>
                {
                (isLoggedIn) ?
                    <div style={{display: "flex", gap: "1rem"}}>
                        <UserText>{userName}님 환영합니다</UserText>
                        <LoginText onClick={logout}>로그아웃</LoginText>
                    </div>
                    
                    :
                    <LoginText onClick={() => navigate('/login')}>로그인/회원가입</LoginText>
                }
            </UserInfoBox>
            <MenuBox>
                <UqButton onClick={() => navigate('/info')}>소개</UqButton>
                <UqButton onClick={() => navigate('/problems')}>문제</UqButton>
                <UqButton onClick={() => navigate('/submissions')}>채점 현황</UqButton>
            </MenuBox>
        </HeaderRightBox>
    </HeaderComponent>
}

export default Header