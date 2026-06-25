import Header from "../components/Header"
import { GradientBackground } from "../styles/GradientBackgrond"
import styled from "styled-components"
import { animation } from "../styles/components"

// 제출 가능한 언어
const LANGUAGES = [
  { value: 'java', label: 'Java' },
  { value: 'python', label: 'Python' },
]

const ContentWrapper = styled.div`
    display: flex;
    width: 85%;
    height: 100%;
    justify-content: center;
    align-items: left;
    flex-direction: column;
`

const Body = styled.div`
    padding: 40px 20px;
    display: flex;
    height: 100%;
    justify-content: center;
    align-items: center;
    flex-direction: column;
`
const BoxContainer = styled.div`
    gap: 0.5rem;
    padding: 1rem;
    max-width: 1500px;
    flex: 1;
    overflow: hidden;
    background: linear-gradient(135deg, #fff8e8 0%, #f4ebd7 100%);
    border: 1px solid #e3d1a4;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(88, 64, 38, 0.12);
    margin-bottom: 24px;
    width: 100%;
    min-width: 0;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;
`

const Title = styled.h1`
    font-size: 2rem;
    white-space: nowrap;
    overflow-x: hidden;
    /* ...으로 말줄임표 생성 */
    text-overflow: ellipsis;
`

const TipBox = styled.div`
    /* 부모 요소의 100%까지 */
    width: 100%;
    padding: 10px 20px;
    border-left: 5px solid gold;
    
    background: #e1ded3;
    border-radius: 8px;
`

const ProblemNumber = styled.span`
    display: inline-block;
    /* 안에 텍스트 크기 만큼만 너비 차지 */
    width: fit-content;
    background: #cbeb2a;
    color: black;
    padding: 12px 20px;
    border-radius: 6px;
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 1rem;
`

const MetaInfoBox = styled.div`
    padding-left: 1rem;
    display: flex;
    flex-direction: column;
    align-items: left;
`

const LangSelectArea = styled.div`
    width: 100%;
    padding: 1rem;
`

const LangSelect = styled.select`
    width: 100%;
    max-width: 300px;
    padding: 1rem 1.5rem;
    border: 2px solid #33415540;
    border-radius: 8px;
    font-size: 15px;
    background: #F8F7F2;
    color: black;
    cursor: pointer;
    transition: all 0.25s ease-in-out;
    font-weight: 500;

    &:focus {
        outline: none;
        border-color: #e8c03e;
        box-shadow: 0 0 0 3px orange;
    }

    &:hover {
        border-color: #D4AF37;
    }
`
// 아래 박스는 코드 에디터를 감싸줘 padding 없이 글씨가 써지는 현상을 막기 위함
const CodeEditorBox = styled.div`
    width: 100%;
    padding: 1rem;
    border-radius: 10px;
    background: #3a3939;
`
const CodeEditor = styled.textarea`
    
    width: 100%;
    height: 500px;
    background: #3a3939;
    color: #e0e0e0;
    border: none;
    padding: 0;
    font-family: 'Monaco', 'Courier New', monospace;
    font-size: 15px;
    line-height: 1.6;
    resize: vertical;
    min-height: 300px;

    &:focus {
        outline: none;
    }

    /* placeholder에 대한 속성 */
    &::placeholder {
        color: #666;
    }
`

const GradientButton = styled.button`
    flex: 1;
    width: 100%;
    padding: 12px 24px;
    /* 보더 없앰 */
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    background: linear-gradient(to right, #da4453, #89216b);
    color: white;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(218, 68, 83, 0.3);
    }
`

const CodeSubmitScreen = () => {
    return <GradientBackground>
        <Header />
        <Body>
            <ContentWrapper>
                <MetaInfoBox>
                    <ProblemNumber>문제 #1000</ProblemNumber>
                    <Title>문제 제목</Title>
                </MetaInfoBox>
                <BoxContainer>
                    <TipBox>
                        <p>
                            💡선택한 언어로 문제에 대한 풀이 코드를 작성 후 제출해주세요.
                            IDE에서 작성 후 아래 제출란에 복사 붙여넣기 하는 것을 권장드립니다.
                        </p>
                    </TipBox>
                    <LangSelectArea>
                        <h1 style={{margin: "0", marginBottom: "10px"}}>언어 선택</h1>
                        <LangSelect>
                            {LANGUAGES.map((lang) => (
                                <option key={lang.value} value={lang.value}>
                                    {lang.label}
                                </option>
                            ))}
                        </LangSelect>
                    </LangSelectArea>
                    <CodeEditorBox>
                        <CodeEditor placeholder="여기에 코드를 입력해주세요."/>
                    </CodeEditorBox>
                    <GradientButton>제출하기</GradientButton>
                    
                </BoxContainer>
            </ContentWrapper>
        </Body>
    </GradientBackground>
}

export default CodeSubmitScreen