import Header from "../components/Header"
import { GradientBackground } from "../styles/GradientBackgrond"
import styled from "styled-components"
import { animation } from "../styles/components"
import { useUser } from "../contexts/UserContext"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { checkHandleAvailable, setUserHandle } from "../apis/Apis"

const Body = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    /* 부모 크기를 믿고 끝까지 늘림 */
    flex: 1;
`

const BoxContainer = styled.div`
    gap: 1rem;
    display: flex;
    /* 아래로 내려감 */
    flex-direction: column;
    justify-content: center;
    align-items: center;

    min-width: 40%;

    background-color: white;

    /* 상하 */
    padding: 1rem 2rem;
    border-radius: 10px;

    box-shadow: 2px 2px 0px 0px black;

    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;
`

const Title = styled.h1`
  font-size: 25px;
  font-weight: 700;
  color: black;
  margin: 0;
  text-align: center;
`

const SubTitle = styled.p`
    margin: 0;
    color: #6B7280;
    font-size: 1rem;
`

const Divider = styled.div`
  width: 100%;
  height: 2px;
  background: gray;
  margin: 1rem 0;
`

const InputContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  width: 100%;
`

const HandleInput = styled.input`
  flex: 1;
  border-radius: 5px;
  font-size: 15px;
  background: #F8F7F2;
  color: gray;
  font-weight: 600;
  min-height: 3rem;

  &::placeholder {
    color: #9CA3AF;
  }

  &:focus {
    outline: none;
    border-color: #fffbf3;
    box-shadow: 0 0 0 3px gray;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`

const CheckButton = styled.button`
    padding: 1rem 1.2rem;
    border-radius: 12px;
    cursor: pointer;
    border: 1px solid black;

    &:hover{
        transform: translateY(-1px);
    }
`

const SetButton = styled.button`
    width: 100%;
    height: 3rem;
    cursor: pointer;
    border-radius: 12px;
    border: 1px solid black;

    &:hover{
        transform: translateY(-1px);
    }
`

const SetHandleScreen = () => {
    const [handle, setHandle] = useState("");
    const [isHandleChecked, setIsHandleChecked] = useState(false);
    const navigate = useNavigate();
    const {setHasHandle, setUserName, setIsLoggedIn} = useUser();

    const checkHandle = () => {
        if (!handle.trim()) {
            alert("닉네임을 입력해주세요.");
            return;
        }

        checkHandleAvailable(handle)
            .then((response) => {
                if(response.data === "TRUE") {
                    alert(`닉네임 "${handle}"(은)는 사용 가능합니다!`)
                    setIsHandleChecked(true);
                } else {
                    alert(`닉네임 "${handle}"(은)는 이미 사용 중입니다. 다른 닉네임을 입력해주세요.`)
                    setIsHandleChecked(false);
                }
            })
    }

    const submitHandle = () => {
        if (!isHandleChecked) {
            alert("닉네임 중복 확인을 먼저 해주세요.")
            return;
        }

        if(handle.trim() === "") {
            alert("닉네임은 공백일 수 없습니다.")
            return;
        }

        setUserHandle(handle)
        .then((response) => {
            alert("닉네임이 성공적으로 설정되었습니다!")
            setUserHandle(response.data.handle)
            setHasHandle(true)
            setUserName(response.data.handle)
            setIsLoggedIn(true)
        })
        .catch((err) => {
            console.error("닉네임 설정 실패:", err.response?.data || err.message)
            alert("닉네임 설정에 실패했습니다. 다시 시도해주세요.")
        })
        .finally(() => {
            navigate("/")
        })
    }
    return <GradientBackground>
        <Header />
        <Body>
            <BoxContainer>
                <Title>
                    사용자 닉네임 설정
                </Title>
                <SubTitle>
                    YTK Oline Judge에서 사용할 닉네임을 설정해주세요
                </SubTitle>
                <Divider/>
                <InputContainer>
                    <HandleInput
                    type="text" 
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)} 
                    placeholder="닉네임 입력"/>
                    <CheckButton onClick={checkHandle}>중복 확인</CheckButton>
                </InputContainer>
                <SetButton onClick={submitHandle}>설정하기</SetButton>
            </BoxContainer>
        </Body>
    </GradientBackground>
}

export default SetHandleScreen