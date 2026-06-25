import { useSearchParams } from "react-router-dom"
import { GradientBackground } from "../styles/GradientBackgrond"
import { useNavigate } from "react-router-dom"

const SocialAuthRedirect = () => {
    const [searchParams] = useSearchParams()
    const service = searchParams.get("service")
    const code = searchParams.get("code")
    const navigate = useNavigate()

    return <GradientBackground>
        <div>소셜 로그인 중....</div>
    </GradientBackground>
}

export default SocialAuthRedirect