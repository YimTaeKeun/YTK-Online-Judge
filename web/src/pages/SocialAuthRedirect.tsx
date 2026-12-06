import { useSearchParams } from "react-router-dom"
import { GradientBackground } from "../styles/GradientBackgrond"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useUser } from "../contexts/UserContext"
import { loginWithSocial, getUserInfo } from "../apis/Apis"

const SocialAuthRedirect = () => {
  const [searchParams] = useSearchParams()
  const service = searchParams.get("service")
  const code = searchParams.get("code")
  const navigate = useNavigate()
  const {setHasHandle, setUserName, setIsLoggedIn} = useUser();

  useEffect(() => {
    if(service && code) {
      loginWithSocial(service, code, import.meta.env.VITE_KAKAO_REDIRECT_URI)
      .then((response) => {
        console.log("소셜 로그인 성공:", response)
        if(response.accessToken) {
          localStorage.setItem("accessToken", response.accessToken)
        }
        if(response.refreshToken) {
          localStorage.setItem("refreshToken", response.refreshToken)
        }

        // response.accessToken 직접 사용 (state 업데이트 대기 불필요)
        if(response.accessToken) {
          getUserInfo(response.accessToken)
            .then((userResponse) => {
              console.log("여기 들어옴")
              console.log("유저 정보 받아옴:", userResponse)
              if(userResponse.data.hasHandle == false) {
                setIsLoggedIn(true);
              } else {
                setHasHandle(true);
                setUserName(userResponse.data.handle);
                setIsLoggedIn(true);
              }
              navigate("/")
            })
            .catch((err) => {
              console.error("유저 정보를 받아오는 데 실패했습니다:", err.response?.data || err.message)
              setIsLoggedIn(false);
              navigate("/")
            })
        }
      })
      .catch((err) => {
        console.error("소셜 로그인 실패:", err.response?.data || err.message)
        console.error("소셜 로그인 실패:", err)
      })
    }
  }, [])

    return <GradientBackground>
        <div>소셜 로그인 중....</div>
    </GradientBackground>
}

export default SocialAuthRedirect