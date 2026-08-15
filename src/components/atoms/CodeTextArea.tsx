import styled from "styled-components";

const CodeTextArea = styled.textarea`
    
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

export default CodeTextArea