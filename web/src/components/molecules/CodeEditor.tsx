import CodeTextArea from "../atoms/CodeTextArea"
import InputContainer from "../atoms/InputContainer"

const CodeEditor = ({readOnly = false, placeHolder = "", value = ""}) => {
    return <InputContainer>
        <CodeTextArea readOnly={readOnly} placeholder={placeHolder} value={value}/>
    </InputContainer>
}

export default CodeEditor