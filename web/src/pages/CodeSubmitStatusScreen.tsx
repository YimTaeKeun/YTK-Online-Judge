import Header from "../components/Header"
import { GradientBackground } from "../styles/GradientBackgrond"
import styled from "styled-components"
import { animation } from "../styles/components"
import PaginationComponent from "../components/PaginationComponent"
// import SubmissionData from "../dummys/submission_status.json";
import { getSubmissionList } from "../apis/Apis"
import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useUser } from "../contexts/UserContext"

// 상태 메시지 변환
const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    COMPLETE: '정답',
    PENDING: '채점 대기',
    RUNTIME_ERROR: '런타임 에러',
    WRONG: '오답'
  }
  return statusMap[status] || status
}

const Body = styled.div`
    flex: 1;
    width: 100%;
    padding: 40px 20px;
    overflow-y: auto;
    background: transparent;
    min-width: 0;
`

const Container = styled.div`
    border-radius: 16px;
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding: 20px 40px;
    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;
    background: linear-gradient(135deg, #fff8e8 0%, #f4ebd7 100%);
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 16px 16px 24px;
    }
`

const Title = styled.div`
    font-size: 30px;
    font-weight: 600;

    @media (max-width: 768px) {
        font-size: 24px;
    }
`

const FilterBox = styled.div`
    margin-top: 20px;
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-wrap: wrap;

    div{
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
        font-weight: 500;
    }

    input{
        border-radius: 10px;
        border: 2px solid gray;
        min-height: 40px;
        width: min(100%, 15rem);
        flex: 1 1 15rem;
        padding: 0 12px;
        box-sizing: border-box;
    }

    @media (max-width: 768px) {
        gap: 0.75rem;
        align-items: stretch;

        div {
            width: 100%;
        }

        input {
            width: 100%;
        }
    }
`

const Button = styled.button`
    border-radius: 10px;
    background-color: transparent;
    border: 1px solid gray;
    min-height: 40px;
    width: 5rem;
    cursor: pointer;
    /* 수평거리 수직거리 흐림반경 번짐반경 색상 내부그림자 */
    box-shadow: 1px 1px 0px 0px gray;

    &:hover{
        
        transform: translateY(1px);
    }
    &:active{
        box-shadow: 0px 0px 0px 0px gray;
    }

    /* 모바일 화면에서  */
    @media (max-width: 768px) {
        width: 100%;
        max-width: 8rem;
    }
`

const StatusBox = styled.div`
    overflow-x: auto;
    margin-top: 2rem;
`

const StatusTable = styled.table`
    border-radius: 20px;
    overflow: hidden;
    width: 100%;
    min-width: 720px;
    border-collapse: collapse;

    /* @media (max-width: 800px) {
        min-width: 50px;
        max-width: 360px;
    } */

    thead{
        background-color: #f2aa6a;
        color: black;
    }

    tbody{
        background-color: transparent;
        tr{
            border-bottom: 1px solid black;
            transition: all 0.25s ease-in-out;

            &:hover{
                background-color: #f8e3c8;
            }
        }
    }

    th{
        padding: 12px 10px;
        text-align: center;
        align-items: center;
        white-space: nowrap;
    }
`


const TableItem = styled.td`
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 70px;
    padding: 8px 4px;
    text-align: center;
    align-items: center;
    white-space: nowrap;

    @media (max-width: 768px) {
        max-width: 140px;
    }
`

const TableItemLink = styled(TableItem)`
    cursor: pointer;
    text-decoration: underline;
`

const ProblemLinkText = styled.a`
    color: #8a820c;
    text-decoration: none;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease-in-out;

    &:hover {
        color: #334155;
        text-decoration: underline;
    }
`

const StatusBadge = styled.div<{status: string}>`
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: ${
        (props) => {
            switch(props.status){
                case 'COMPLETE':
                    return '#d4edda'
                case 'PENDING':
                    return '#fff3cd';
                case 'RUNTIME_ERROR':
                    return '#f8d7da';
                case 'WRONG':
                    return '#f8d7da';
                default:
                    return 'gray';
            }
        }
    };
    border-radius: 10px;
`

interface SubmissionDataInterface{
    submissionId: string,
    problemId: number,
    problemTitle: string,
    lang: string,
    userHandle: string,
    status: string,
    message: string,
    createdAt: string
}

const CodeSubmitStatusScreen = () => {
    const [searchParams] = useSearchParams()
    const [submissionData, setSubmissionData] = useState<SubmissionDataInterface[] | null>(null);
    const [totalPage, setTotalPage] = useState(1)
    const {isLoggedIn} = useUser()

    const [searchText, setSearchText] = useState('')
    
    const navigate = useNavigate()

    // 현재 페이지
    const nowPage = searchParams.get('page') || '1'
    // 검색할 유저
    const handle = searchParams.get('handle')

    useEffect(() => {
        if(handle && handle != '') setSearchText(handle)
        getSubmissionList(Number(nowPage), handle)
        .then((data) => {
            setSubmissionData(data.content)
            setTotalPage(data.page.totalPages)
        })
    }, [window.location.search])

    const buildSearchUrl = (page: string) => {
        const params = new URLSearchParams()
        // url 파라미터로부터 가져온 검색 텍스트를 가져옴
        if(handle && handle != '') params.set('handle', handle)
        params.set('page', page)
        return `/submissions?${params.toString()}`
    }


    return <GradientBackground>
        <Header />
        <Body>
            <Container>
                <Title>채점 현황</Title>
                <FilterBox>
                    <div>사용자 검색</div>
                    <input placeholder="사용자 아이디 입력...." value={searchText} onChange={(e) => setSearchText(e.target.value)}/>
                    <Button onClick={() => {
                        if(searchText.trim() != '') navigate(`/submissions?handle=${encodeURIComponent(searchText)}`)
                    }} >검색</Button>
                </FilterBox>
                <StatusBox>
                    <StatusTable>
                        <thead>
                            <tr>
                                <th>제출 번호</th>
                                <th style={{padding: '5px 4px'}}>문제 번호</th>
                                <th style={{minWidth: "120px"}}>문제 제목</th>
                                <th>제출자</th>
                                <th>결과</th>
                                <th>언어</th>
                                <th>제출 시간</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                (submissionData != null && submissionData.length > 0) ?
                                submissionData.map(
                                    ((each) => {
                                        return <tr>
                                            <TableItem style={{overflow: "visible", whiteSpace: "wrap"}}>{each.submissionId}</TableItem>
                                            <TableItem style={{maxWidth: "10px"}}><ProblemLinkText onClick={() => navigate(`/problems/${each.problemId}`)}>{each.problemId}</ProblemLinkText></TableItem>
                                            <TableItem style={{maxWidth: "20px"}}><ProblemLinkText onClick={() => navigate(`/problems/${each.problemId}`)}>{each.problemTitle}</ProblemLinkText></TableItem>
                                            <TableItem>{each.userHandle}</TableItem>
                                            <TableItem>
                                                <StatusBadge status={each.status}>
                                                    {getStatusText(each.status)}
                                                </StatusBadge>
                                                
                                            </TableItem>
                                            <TableItemLink onClick={() => {
                                                if(!isLoggedIn) alert("로그인 후 이용 가능힙니다.");
                                                else navigate(`/submissions/detail?sid=${each.submissionId}`)
                                            }}>{each.lang}</TableItemLink>
                                            <TableItem style={{overflow: "visible", whiteSpace: "wrap"}}>{each.createdAt}</TableItem>
                                        </tr>
                                    })
                                ):
                                <tr>
                                    <td colSpan={7} style={{ textAlign: "center" }}>
                                        채점 데이터가 없습니다.
                                    </td>
                                </tr>
                                
                            }
                        </tbody>
                    </StatusTable>
                </StatusBox>
                <PaginationComponent
                    totalPage={totalPage} nowPageNumber={Number(nowPage)} handlePageFunc={(targetPage: number) => {
                        navigate(buildSearchUrl(targetPage.toString()))
                }}/>
            </Container>
        </Body>
    </GradientBackground>
}

export default CodeSubmitStatusScreen