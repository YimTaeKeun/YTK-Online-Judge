import styled from "styled-components";

const FooterContainer = styled.div`
    border-top: 1px solid black;
    background-color: #c4b8b8;
`

const Footer = () => {
    return <FooterContainer>
        <p>
            제작자: 임태근
        </p>
        <p>
            이메일주소: ytk030305@naver.com
        </p>
        <p>
            <a href="https://github.com/YimTaeKeun">제작자 github 링크</a>
        </p>
    </FooterContainer>
    

}
export default Footer;