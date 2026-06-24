import styled from "styled-components"
import { GradientBackground } from "../styles/GradientBackgrond"
import Header from "../components/Header"
import { animation } from "../styles/components"
import problemData from "../dummys/problem_list_data.json";
import PaginationComponent from "../components/PaginationComponent";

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
    height: 60px;
    /* background-color: gray; */
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;


`

const Button = styled.button`
    border-radius: 20px;
    border: 1px solid black;
    cursor: pointer;
    min-height: 40px;
    min-width: 60px;
    background-color: transparent;
    box-shadow: 0 8px 24px rgba(88, 64, 38, 0.12);

    &:hover{

        transform: translateY(1px);
    }
`



const ProblemListScreen = () => {
    return <GradientBackground>
        <Header/>
        <Body>
            <Container>
                <BoxContainer>
                    <FiltersBox>
                        
                        <Button>
                            문제 번호 ↑
                        </Button>
                        <Button>
                            문제 번호 ↓
                        </Button>
                        <Button>
                            난이도 ↑
                        </Button>
                        <Button>
                            난이도 ↓
                        </Button>
                        <Button>
                            문제명 ↑
                        </Button>
                        <Button>
                            문제명 ↓
                        </Button>
                        
                    </FiltersBox>
                </BoxContainer>
            </Container>
            <Container>
                <BoxContainer>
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
                                    return <TableItem difficulty={each.difficulty}>
                                    <td>{each.id}</td>
                                    <td>{each.title}</td>
                                    <td>{each.difficulty}</td>
                                </TableItem>
                                })
                            }
                            
                        </TableBody>
                    </StyledTable>
                </BoxContainer>
            </Container>
            <PaginationComponent
            totalPage={10} nowPageNumber={1} handlePageFunc={(targetPage: number) => {
            }}
            ></PaginationComponent>
        </Body>
    </GradientBackground>
}

export default ProblemListScreen