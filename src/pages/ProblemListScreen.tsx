import styled from "styled-components"
import { GradientBackground } from "../styles/GradientBackgrond"
import Header from "../components/Header"
import { animation } from "../styles/components"
// import problemData from "../dummys/problem_list_data.json";
import PaginationComponent from "../components/PaginationComponent";
import { getProblemList } from "../apis/Apis";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const Body = styled.div`
    flex: 1;
    width: 100%;
    padding: 40px 20px;
    overflow-y: auto;
    background: transparent;
    min-width: 0;
`

const Container = styled.div`
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding: 0 8px;
    animation-name: ${animation.slideUp};
    animation-duration: 0.5s;
`

const BoxContainer = styled.div`
    overflow: hidden;
    background: linear-gradient(135deg, #fff8e8 0%, #f4ebd7 100%);
    border: 1px solid #e3d1a4;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(88, 64, 38, 0.12);
    margin-bottom: 24px;
    width: 100%;
    min-width: 0;
`

const StyledTable = styled.table`
    width: 100%;
    /* 이웃하는 테두리를 하나로 합쳐서 한 줄로 그림 */
    border-collapse: collapse;
    font-size: 15px;
    color: #4b3b2c;
`

const TableHead = styled.thead`
    background: linear-gradient(90deg, #6c7a4f 0%, #83945f 100%);
    color: #fffdf7;

    th {
        padding: 12px 10px;
        text-align: center;
        font-weight: 600;
        letter-spacing: 0.5px;
        white-space: nowrap;
        border-bottom: 1px solid #7d8b65;
    }
`

const TableBody = styled.tbody`
    tr {
        transition: background-attachment 0.2s ease;
    }

    /* 부모 요소으이 자식 중에서 특정 순서에 있는 요소를 고름 */
    /* 안에 even 파라미터는 짝수번째 요소들만 */
    /* tr:nth-child(even) {
        background: #fcf6e8;
    } */

    tr:hover {
        opacity: 0.7;
    }

    td {
        padding: 12px 10px;
        border-bottom: 1px solid #e6dcc6;
        cursor: pointer;
        max-width: 100px;
        text-align: center;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }

    /* 마지막 요소만 */
    tr:last-child td {
        border-bottom: none;
    }
`

const TableItem = styled.tr<{ difficulty: number}>`
    background-color: ${
        props => {
            let diff = props.difficulty;
            if(diff <= 5) return 'rgba(212, 237, 218, 0.8)';
            if(diff <= 10) return 'rgba(238, 221, 38, 0.8)';
            if(diff <= 15) return 'rgba(228, 156, 33, 0.8)';
            if(diff <= 20) return 'rgba(207, 76, 24, 0.8)';
            if(diff <= 25) return 'rgba(214, 57, 21, 0.9)';
            return 'rgba(255, 0, 0, 0.8)';
        }
    };
`

const FiltersBox = styled.div`
    width: 100%;
    min-height: 60px;
    padding: 10px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    background: linear-gradient(135deg, #faf8f3 0%, #f5f0e6 100%);
    border: 1px solid #e9dccf;
    border-radius: 12px;
`

const Button = styled.button<{state: boolean}>`
    border-radius: 20px;
    border: 1px solid black;
    cursor: pointer;
    min-height: 40px;
    min-width: 60px;
    background-color: ${
        (props) => {
            if(props.state == false) return 'transparent'
            else return 'orange'
        }
    };
    box-shadow: 0 8px 24px rgba(88, 64, 38, 0.12);

    &:hover{

        transform: translateY(1px);
    }
`

const SearchBox = styled.div`
    gap: 1rem;
    width: 100%;
    display: grid;
    grid-template-columns: 9fr 1fr;

    @media (max-width: 800px) {
        grid-template-columns: 5fr 1fr;
    }
`

const SearchInput = styled.input`
    width: 100%;
    min-height: 40px;
    border-radius: 10px;

    outline-color: #686663;
    border: 1px solid black;

    &::placeholder{
        color: #cfcece;
    }
`
// 검색 버튼
const SearchButton = styled.button`
    border-radius: 10px;
    cursor: pointer;
    color: white;
    border: none;
    background: linear-gradient(to right, #4f3c3e, #4c3b31);
    box-shadow: 2px 2px 0px 0px gray;

    &:hover{
        box-shadow: 3px 3px 0px 0px gray;
        transform: translateY(-0.5px);
    }
`

interface ProblemDataInterface{
    problemNumber: number
    title: string
    difficulty: number
    status: string
    createdAt: string
    updatedAt: string
    tags: string[]
}

interface ProblemFilterInterface{
    tags: string[] // 필터링 태그들
    searchTerm: string | null // 검색 문자열
    ascSortFields: string[]// 오름차순 정렬 필터 리스트
    descSortFields: string[]// 내림차순 정렬 필터 리스트
}

interface FilterBtnState{
    PNumU: boolean // 문제 번호 오름차순
    PNumD: boolean // 문제 번호 내림차순
    DU: boolean // 난이도 오름차순
    DD: boolean // 난이도 내림차순
    PNameU: boolean // 문제 이름 오름차순
    PNameD: boolean // 문제 이름 내림차순
}




const ProblemListScreen = () => {
    
    // 문제 리스트 데이터
    const [problemData, setProblemData] = useState<ProblemDataInterface[]>([])

    const [searchTerm, setSearchTerm] = useState('')

    // 버튼 상태
    const [buttonState, setButtonState] = useState<FilterBtnState>({PNumU: false, PNumD: false, DU: false, DD: false, PNameD: false, PNameU: false})

    // 필터
    const [filter, setFilter] = useState<ProblemFilterInterface>({tags:[], searchTerm:null, ascSortFields:[], descSortFields:[]});

    // 네비게이터
    const navigate = useNavigate()
    // 파라미터 훅
    const [searchParams] = useSearchParams()
    const tagsRaw = searchParams.get('tags')
    const tagsList = (tagsRaw) ? tagsRaw.split(',') : []

    const ascRaw = searchParams.get('asc')
    const ascList = (ascRaw) ? ascRaw.split(',') : []

    const descRaw = searchParams.get('desc')
    const descList = (descRaw) ? descRaw.split(',') : []


    // 문제 총 페이지
    const [totalPage, setTotalPage] = useState<number>(1);

    // 현재 페이지
    const page = searchParams.get("page") || "1"
    const problemName = searchParams.get("problemName")

    // url을 제작합니다.
    const buildSearchUrl = (page: string = '1', finalAsc: string[] = ascList, finalDesc: string[] = descList) => {
        // let asc = [...ascList]
        // let desc = [...descList]
        // if(addAsc != null) asc = [...asc, addAsc]
        // if(addDesc != null) desc = [...desc, addDesc]

        const params = new URLSearchParams()
        params.set('page', page)
        if (searchTerm.trim()) params.set('problemName', searchTerm.trim())
        if (finalAsc.length > 0) params.set('asc', finalAsc.join(','))
        if (finalDesc.length > 0) params.set('desc', finalDesc.join(','))
        if (filter.tags.length > 0) params.set('tags', filter.tags.join(','))
        return `/problems?${params.toString()}`
    }

    const { data, isLoading, error } = useQuery({
        queryKey: ['problemList', page, problemName, tagsRaw, ascRaw, descRaw],
        queryFn: () => getProblemList(parseInt(page), problemName, tagsRaw, ascRaw, descRaw),
        staleTime: 300000 // 5분
    });

    // useEffect에서 data 변경 감지
    useEffect(() => {
        if (data) {
            setTotalPage(data.page.totalPages)
            setProblemData(data.content)
        }
    }, [data])

    const updateButtonState = () => {
        const mapper = {
            "problemName": "PName",
            "difficulty": "D",
            "problemNumber": "PNum"
        }
        const asc = searchParams.get("asc")?.split(',')
        const desc = searchParams.get("desc")?.split(',')
        asc?.map((each) => {
            // typeof mapper: mapper의 타입을 역추적
            // keyof: mapper의 problemName, difficulty, problemNumber만 쏙 빼냄
            // 즉 each as keyof typeof mapper는 "problemName" | "difficulty" | "problemNumber" 중 하나라고 선언하는 꼴
            const toKey = mapper[each as keyof typeof mapper] + 'U' // 오름차순 postfix
            setButtonState({...buttonState, [toKey]: true})
        })
        desc?.map((each) => {
            const toKey = mapper[each as keyof typeof mapper] + 'D' // 내림차순 postfix
            setButtonState({...buttonState, [toKey]: true})
        })
    }

    const updateFilterState = () => {
        if(problemName) setSearchTerm(problemName)
        setFilter({
            tags: tagsList,
            ascSortFields: ascList,
            descSortFields: descList,
            searchTerm: searchParams.get('problemName')
        })
    }

    useEffect(() => {
        // 버튼 상태를 바꿉니다.
        updateButtonState()
        // 필터 상태 정보를 변경합니다.
        updateFilterState()
    }, [searchParams])

    const changeBtnState = (key: string, nextState: boolean) => {
        setButtonState({...buttonState, [key]: nextState})
    }

    const handleBtnClk = (buttonName: string, strategy: 'asc' | 'desc', nextState: boolean) => {
        // mapper를 사용해서 올바른 상태 키 생성
        const mapper = {
            "problemName": "PName",
            "difficulty": "D",
            "problemNumber": "PNum"
        }
        const stateKey = mapper[buttonName as keyof typeof mapper] + (strategy === 'asc' ? 'U' : 'D')
        changeBtnState(stateKey, nextState)

        if(nextState){
            if(strategy == 'asc'){
                const temp = [...ascList, buttonName]
                setFilter({
                    tags: filter.tags,
                    ascSortFields: temp,
                    descSortFields: filter.descSortFields,
                    searchTerm: filter.searchTerm
                })
                // const ascL = [...ascList, ]
                navigate(buildSearchUrl('1', temp, filter.descSortFields))
            }
            else {
                const temp = [...filter.descSortFields, buttonName]
                setFilter({
                    tags: filter.tags,
                    ascSortFields: filter.ascSortFields,
                    descSortFields: temp,
                    searchTerm: filter.searchTerm
                })
                navigate(buildSearchUrl('1', filter.ascSortFields, temp))
            }
        }
        else{
            if(strategy == 'asc'){
                const temp = ascList.filter((each) => each != buttonName)
                setFilter({
                    tags: filter.tags,
                    ascSortFields: temp,
                    descSortFields: filter.descSortFields,
                    searchTerm: filter.searchTerm
                })
                navigate(buildSearchUrl('1', temp, filter.descSortFields))
            }
            else {
                const temp = descList.filter((each) => each != buttonName)
                setFilter({
                    tags: filter.tags,
                    ascSortFields: filter.ascSortFields,
                    descSortFields: temp,
                    searchTerm: filter.searchTerm
                })
                navigate(buildSearchUrl('1', filter.ascSortFields, temp))
            }
        }

        
    }


    return <GradientBackground>
        <Header/>
        <Body>
            <Container>
                <BoxContainer>
                    <FiltersBox>
                        <SearchBox>
                            <SearchInput
                            placeholder="이곳에 검색할 문제 이름을 입력해주세요..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    navigate(buildSearchUrl())
                                }
                            }}
                            />
                            <SearchButton
                            onClick={() => {
                                navigate(buildSearchUrl())
                            }}
                            >검색</SearchButton>
                        </SearchBox>
                        <Button state={buttonState.PNumU} onClick={() => handleBtnClk('problemNumber', 'asc', !buttonState.PNumU)}>문제 번호 ↑</Button>
                        <Button state={buttonState.PNumD} onClick={() => handleBtnClk('problemNumber', 'desc', !buttonState.PNumD)}>문제 번호 ↓</Button>
                        <Button state={buttonState.DU} onClick={() => handleBtnClk('difficulty', 'asc', !buttonState.DU)}>난이도 ↑</Button>
                        <Button state={buttonState.DD} onClick={() => handleBtnClk('difficulty', 'desc', !buttonState.DD)}>난이도 ↓</Button>
                        <Button state={buttonState.PNameU} onClick={() => handleBtnClk('problemName', 'asc', !buttonState.PNameU)}>문제명 ↑</Button>
                        <Button state={buttonState.PNameD} onClick={() => handleBtnClk('problemName', 'desc', !buttonState.PNameD)}>문제명 ↓</Button>
                    </FiltersBox>
                </BoxContainer>
            </Container>
            <Container>
                <BoxContainer>
                    {isLoading ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#4b3b2c', fontSize: '16px' }}>로딩 중...</div>
                    ) : error ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#d9534f', fontSize: '16px' }}>오류 발생: {error.message}</div>
                    ) : (problemData.length == 0) ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#4b3b2c', fontSize: '16px' }}>문제 정보가 없습니다.</div>
                    )
                    : (
                        <StyledTable>
                            <TableHead>
                                <tr>
                                    <th>문제 번호</th>
                                    <th>문제 제목</th>
                                    <th>난이도 정보</th>
                                </tr>
                            </TableHead>
                            <TableBody>
                                {
                                    problemData.map((each) => {
                                        return <TableItem difficulty={each.difficulty} onClick={() => navigate(`/problems/${each.problemNumber}`)}>
                                        <td>{each.problemNumber}</td>
                                        <td>{each.title}</td>
                                        <td>{each.difficulty}</td>
                                    </TableItem>
                                    })
                                }
                                
                            </TableBody>
                        </StyledTable>
                    )}
                </BoxContainer>
            </Container>
            <PaginationComponent
            totalPage={totalPage} nowPageNumber={parseInt(page)} handlePageFunc={(targetPage: number) => {
                navigate(buildSearchUrl(targetPage.toString()))
            }}
            ></PaginationComponent>
        </Body>
    </GradientBackground>
}

export default ProblemListScreen