import styled from "styled-components";
import { GradientBackground } from "../styles/GradientBackgrond";
import Header from "../components/Header";
import { animation } from "../styles/components";

const Box = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border: 1px solid white;
    border-radius: 15px;
    padding: 40px 20px;
    width: 60%;
    box-shadow: 10px 10px 5px rgba(0, 0, 0, 0.3), 0 10px 2px rgba(0, 0, 0, 0.23);
    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;

        
    @media (max-width: 655px) {
        width: 100%;
    }
`

const Body = styled.div`
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
`

const Text = styled.h4`
    margin: 10px;
    font-size: 15px;
    font-weight: 400;
    color: white;
`

const SubText = styled(Text)`
    color: #d8d6d6;
`

const LinkText = styled.a`
    color: #c6cbcf;
`

const InfoScreen = () => {
    return <GradientBackground>
        <Header />
        <Body>
            <Box>
                <Text>AI가 생성한 알고리즘 문제들을 풀어보는 코딩 온라인 저지 사이트, YTK Online Judge입니다</Text>
                <br></br>
                <SubText>github: <LinkText href="https://github.com/YimTaeKeun">https://github.com/YimTaeKeun</LinkText></SubText>
                <SubText>이메일: ytk030305@naver.com</SubText>
                <SubText>© 2026 임태근. All rights reserved.</SubText>
            </Box>
        </Body>
    </GradientBackground>
}

export default InfoScreen