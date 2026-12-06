import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { GradientBackground } from "../styles/GradientBackgrond"
import { getSubmitDetail } from "../apis/Apis"
import { useSearchParams } from "react-router-dom"
import BoxContainer from "../components/atoms/BoxContainer"
import Header from "../components/Header"
import styled from "styled-components"
import { Editor } from "@monaco-editor/react"
import MiniTitleText from "../components/atoms/MiniTitleText"

interface CodeInfo{
    userCode: string
    createdAt: string | null
    message: string | null
    submissionId: string | null
    problemId: number
    status: string | null
    userHandle: string | null
    lang: string | null
}

const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex: 1;
    padding: 2rem;
`

const DetailCard = styled(BoxContainer)`
    width: min(100%, 1100px);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`

const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(17, 24, 39, 0.08);
`

const Title = styled.h1`
    margin: 0;
    font-size: clamp(1.7rem, 2.6vw, 2.2rem);
    color: #1f2937;
`

const StatusBadge = styled.span<{ $status?: string | null }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 0.9rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    background: ${({ $status }) => {
        if (!$status) return "#e5e7eb";
        if ($status.includes("성공") || $status.includes("맞았습니다") || $status.includes("AC") || $status.includes("Accepted")) return "#dcfce7";
        if ($status.includes("실패") || $status.includes("오답") || $status.includes("WA") || $status.includes("Wrong")) return "#fee2e2";
        if ($status.includes("채점") || $status.includes("런타임") || $status.includes("RE") || $status.includes("Runtime")) return "#fff7ed";
        return "#e0e7ff";
    }};
    color: ${({ $status }) => {
        if (!$status) return "#374151";
        if ($status.includes("성공") || $status.includes("맞았습니다") || $status.includes("AC") || $status.includes("Accepted")) return "#166534";
        if ($status.includes("실패") || $status.includes("오답") || $status.includes("WA") || $status.includes("Wrong")) return "#b91c1c";
        if ($status.includes("채점") || $status.includes("런타임") || $status.includes("RE") || $status.includes("Runtime")) return "#9a4d00";
        return "#3730a3";
    }};
    border: 1px solid rgba(15, 23, 42, 0.06);
`

const MetaGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
`

const MetaItem = styled.div`
    background: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 14px;
    padding: 1rem 1.1rem;
`

const MetaLabel = styled.div`
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 0.45rem;
`

const MetaValue = styled.div`
    font-size: 1rem;
    font-weight: 600;
    color: #111827;
    line-height: 1.5;
`

const LinkText = styled.button`
    border: none;
    background: transparent;
    padding: 0;
    margin: 0;
    font: inherit;
    cursor: pointer;
    color: #2f6fed;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    text-align: left;
`

const MessageBox = styled.div`
    background: linear-gradient(135deg, rgba(255, 247, 237, 0.9), rgba(254, 242, 242, 0.8));
    border: 1px solid rgba(251, 146, 60, 0.16);
    border-radius: 14px;
    padding: 1rem 1.1rem;
    color: #7c2d12;
    font-size: 0.95rem;
    line-height: 1.6;
    white-space: pre-wrap;
`

const CodeSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`

const SectionTitle = styled(MiniTitleText)`
    margin: 0;
    font-size: 1rem;
    color: #374151;
`

const UserCodeDetail = () => {
    const [searchParams] = useSearchParams()
    const [codeInfo, setCodeInfo] = useState<CodeInfo>();

    // 제출 번호
    const submitCode = searchParams.get("sid")
    const navigate = useNavigate()

    useEffect(() => {
        if(submitCode == null) navigate("/");
        else{
            getSubmitDetail(submitCode)
                    .then((data) => {
                        console.log(data.data)
                        setCodeInfo(data.data)
                    })
                    .catch((err) => {
                        console.log(err)
                    })
        }
        
    }, [submitCode])

    return <GradientBackground>
        <Header />
        <Container>
            <DetailCard>
                <HeaderRow>
                    <Title>코드 정보</Title>
                    <StatusBadge $status={codeInfo?.status}>{codeInfo?.status ?? "대기 중"}</StatusBadge>
                </HeaderRow>

                <MetaGrid>
                    <MetaItem>
                        <MetaLabel>문제</MetaLabel>
                        <MetaValue>
                            <LinkText onClick={() => navigate(`/problems/${codeInfo?.problemId}`)}>
                                #{codeInfo?.problemId ?? "-"}
                            </LinkText>
                        </MetaValue>
                    </MetaItem>

                    <MetaItem>
                        <MetaLabel>제출일</MetaLabel>
                        <MetaValue>{codeInfo?.createdAt ?? "-"}</MetaValue>
                    </MetaItem>

                    <MetaItem>
                        <MetaLabel>작성자</MetaLabel>
                        <MetaValue>{codeInfo?.userHandle ?? "-"}</MetaValue>
                    </MetaItem>
                    <MetaItem>
                        <MetaLabel>제출 언어</MetaLabel>
                        <MetaValue>{codeInfo?.lang ?? "-"}</MetaValue>
                    </MetaItem>
                </MetaGrid>

                {
                    (codeInfo?.message) &&
                    <MessageBox>
                        {codeInfo.message}
                    </MessageBox>
                }

                <CodeSection>
                    <SectionTitle>제출 코드</SectionTitle>
                    <Editor
                        height="500px"
                        language={codeInfo?.lang ?? "Text"}
                        theme="vs-dark"
                        value={codeInfo?.userCode}
                        options={{
                            readOnly: true,
                            minimap: { enabled: false },
                            fontSize: 15,
                            wordWrap: "on",
                            scrollBeyondLastLine: false,
                        }}
                        />
                </CodeSection>
            </DetailCard>
        </Container>
    </GradientBackground>
}

export default UserCodeDetail