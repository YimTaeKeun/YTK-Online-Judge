import styled from "styled-components"
import Header from "../components/Header"
import { GradientBackground } from "../styles/GradientBackgrond"
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { animation } from "../styles/components"
import { useEffect , useState } from "react"
import { getProblemDetail } from "../apis/Apis"
import { useNavigate, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"

const Body = styled.div`
/* 플렉스 아이템이 부모 요소의 남은 공간을 자신의 비율 만큼 채우도록 만듦 */
    flex: 1;
    width: 100%;
    padding: 40px 20px;
    overflow-y: auto;
    background: transparent;
    min-width: 0;
`

const Container = styled.div`
    max-width: 900px;
    width: 100%;
    margin: 0 auto;
    padding: 0 8px;
    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;
`

const ProblemCard = styled.div`
    background: white;
    border-radius: 12px;
    padding: 32px;
    box-shadow: 0 10px 30px rgba(218, 68, 83, 0.15);
    margin-bottom: 24px;
    width: 100%;
    min-width: 0;
`

const ProblemTitle = styled.h1`
    font-size: 28px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 16px;
    line-height: 1.4;
`

const MetaInfo = styled.div`
    display: flex;
    gap: 20px;
    margin-bottom: 24px;
    flex-wrap: wrap;
`

const MetaItem = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`

const BadgeBase = styled.span`
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
`

const DifficultyBadge = styled(BadgeBase)`
    background-color: #d4edda;
    color: #155724;
`

const ProblemNumberBadge = styled(BadgeBase)`
    background-color: #c4cdd4;
    color: #454444;
    font-size: 15px;
`

const StatusBadge = styled(BadgeBase)<{status: string}>`
    background-color: ${props => props.status === 'PENDING' ? '#EF4444' : '#10B981'};
    color: ${props => props.status === 'PENDING' ? 'white' : '#155724'};
`

const CategoryBadge = styled(BadgeBase)`
    margin-right: 12px;
    margin-bottom: 8px;
    background: rgba(217, 115, 149, 0.1);
    color: #d09933;
    cursor: pointer;
    display: inline-flex;
    flex-wrap: wrap;
`
const ConstraintBadge = styled(BadgeBase)`
    background: rgba(217, 115, 149, 0.1);
    color: #d09933;
`

const SectionTitle = styled.h2`
    font-size: 16px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 12px;
    margin-top: 24px;
    padding-bottom: 8px;
    border-bottom: 2px solid #da4453;
    display: inline-block;
`

const SectionContent = styled.div`
    font-size: 14px;
    line-height: 1.8;
    color: #444;
    margin-bottom: 20px;
    white-space: pre-wrap;
    word-break: break-word;
    min-width: 0;
`

// 읽기 전용
const CodeBlock = styled.pre`
/* 살짝 탁한 흰색 */
    background: #f5f5f5;
    padding: 16px;
    border-radius: 8px;
    border-left: 4px solid #da4453;
    overflow-x: auto;
    font-size: 13px;
    font-family: "Monaco", "Courier New", monospace;
    line-height: 1.6;
    margin: 12px 0;
    white-space: pre-wrap;
    word-break: break-word;
    min-width: 0;
`

const ActionButtons = styled.div`
    display: flex;
    gap: 12px;
    margin-top: 32px;
`

const GradientButton = styled.button`
    flex: 1;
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

interface Limits{
    time: string
    memory: string
    etcLimit: string
}

interface ExampleData{
    inputEx: string
    outputEx: string
}

interface ProblemDataInterface{
    title: string
    difficulty: number
    tags: string[]
    content: string
    inputDescription: string
    outputDescription: string
    exampleData: ExampleData[]
    limits: Limits
    status: string
}

const ProblemDetail = () => {
    const navigate = useNavigate()
    // path variable 가져옴
    const { id } = useParams()
    const [problemData, setProblemData] = useState<ProblemDataInterface>({
        title: '',
        difficulty: 0,
        tags: [''],
        content: '',
        inputDescription: '',
        outputDescription: '',
        exampleData: [
            {
                inputEx: '',
                outputEx: ''
            }
        ],
        limits: {
            time: '',
            memory: '',
            etcLimit: ''
        },
        status: ''
    });

    

    const {data} = useQuery({
        queryKey: ['problemDetail', id],
        queryFn: () => getProblemDetail(Number(id)),
        staleTime: 300000 // 5분
    })

    useEffect(() => {
        if(data){
            setProblemData(data)
        }
    }, [data])


    return (
        <GradientBackground>
            <Header />
            <Body>
                <Container>
                    <ProblemCard>
                        <ProblemNumberBadge>
                            #{id}
                        </ProblemNumberBadge>
                        <ProblemTitle>{problemData.title}</ProblemTitle>

                        <MetaInfo>
                            <MetaItem>
                                <DifficultyBadge>
                                    난이도: {problemData.difficulty}
                                </DifficultyBadge>
                            </MetaItem>
                            <MetaItem>
                                <ConstraintBadge>
                                    {problemData.limits.time}초
                                </ConstraintBadge>
                            </MetaItem>
                            <MetaItem>
                                <ConstraintBadge>
                                    {problemData.limits.memory} MB
                                </ConstraintBadge>
                            </MetaItem>
                            <MetaItem>
                                <StatusBadge status={problemData.status}>
                                    {(problemData.status === "PENDING" ? "검수 중" : "검수 완료")}
                                </StatusBadge>
                            </MetaItem>
                        </MetaInfo>
                        <ActionButtons>
                            <GradientButton className="primary" onClick={() => navigate(`/problems/submit/${id}`)}>제출하기</GradientButton>
                        </ActionButtons>

                        <SectionTitle>문제</SectionTitle>
                        <SectionContent>
                            <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                {problemData.content}
                            </ReactMarkdown>
                        </SectionContent>
                        {
                            (problemData.limits.etcLimit != null && problemData.limits.etcLimit !== "") &&
                            <div>
                                <SectionTitle>기타 제한</SectionTitle>
                                
                                <SectionContent>
                                    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                        {problemData.limits.etcLimit}
                                    </ReactMarkdown>
                                </SectionContent>
                            </div>
                            
                        }
                        <SectionTitle>입력</SectionTitle>
                        <SectionContent>
                            <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                {problemData.inputDescription}
                            </ReactMarkdown>
                        </SectionContent>

                        <SectionTitle>출력</SectionTitle>
                        <SectionContent>
                            <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                {problemData.outputDescription}
                            </ReactMarkdown>
                        </SectionContent>

                        {
                            (problemData.limits.etcLimit) && 
                            <div>
                                <SectionTitle>기타 제한</SectionTitle>
                                <SectionContent>
                                    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                                        {problemData.limits.etcLimit}
                                    </ReactMarkdown>
                                </SectionContent>
                            </div>
                        }
                        

                        <SectionTitle>입출력 예제</SectionTitle>
                        {
                            problemData.exampleData.map((ex, index) => {
                                return <div key={index}>
                                    <div>예시 입력 {index + 1}</div>
                                    <CodeBlock>{ex.inputEx}</CodeBlock>
                                    <div>예시 출력 {index + 1}</div>
                                    <CodeBlock>{ex.outputEx}</CodeBlock>
                                </div>
                            })
                        }

                        <SectionTitle>문제 분류</SectionTitle>
                        <SectionContent>
                            {
                                problemData.tags.map(each => {
                                    return <CategoryBadge onClick={() => navigate(`/problems?tags=${encodeURIComponent(each)}`)}>
                                        {each}
                                    </CategoryBadge>
                                })
                            }
                        </SectionContent>
                        
                    </ProblemCard>
                </Container>
            </Body>
        </GradientBackground>
    )
}

export default ProblemDetail