import { createContext, useState, useEffect, useContext } from "react"
import { getUserInfo, logoutUser } from "../apis/Apis"

// Context는 컴포넌트 사이로 프롭을 전달하는 번거로움과 복잡성을 해결하기 위해
// 모든 컴포넌트에서 데이터를 접근할 수 있도록 하는 시스템

interface UserContextType {
    // 유저 이름 (유저 핸들)
    userName: string | null;
    // 로딩 중인가
    isLoading: boolean;
    // 로그인을 했는가
    isLoggedIn: boolean;
    setIsLoggedIn: (isLogin: boolean) => void;
    setUserName: (name: string | null) => void;
    // 유저 이름이 등록이 되어 있는가
    hasHandle: boolean;
    setHasHandle: (hasHandle: boolean) => void;
    refreshUser: () => void;
    logout: () => void;
}

// UserContextType을 받는 컨텍스트를 만듭니다. 
const UserContext = createContext<UserContextType | undefined>(undefined);

// 다른 컴포넌트를 감싸기 위한 프로바이더
export const UserProvider = ({children}: {children: React.ReactNode}) => {
    const [userName, setUserName] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [hasHandle, setHasHandle] = useState(false);

    const logout = () => {
      const accessToken = localStorage.getItem('accessToken')
      const refreshToken = localStorage.getItem('refreshToken')
      if(!isLoggedIn || accessToken == null || refreshToken == null){
        alert("잘못된 접근")
        return
      }
      
      logoutUser(accessToken, refreshToken)
      .then(() => {})
      .catch((err) => console.log(err))

      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken')
      setIsLoggedIn(false);
      setUserName(null);
      setHasHandle(false);
    }

    const fetchUserInfo = () => {
        const accessToken = localStorage.getItem('accessToken')
        if(!accessToken){
          setIsLoading(false);
          setIsLoggedIn(false);
          return;
        }

        getUserInfo()
          .then((response) => {
            console.log("유저 정보 받아옴:", response)
            if(response.data.hasHandle == false) {
              setIsLoggedIn(true);
            } else {
              setHasHandle(true);
              setUserName(response.data.handle);
              setIsLoggedIn(true);
            }
          })
          .catch((err) => {
            console.error("유저 정보를 받아오는 데 실패했습니다:", err.response?.data || err.message)
            setIsLoggedIn(false);
          })
          .finally(() => setIsLoading(false));
    }

    useEffect(() => {
        fetchUserInfo();
    }, [])

    return (
        <UserContext.Provider value={{userName, setUserName, isLoading, isLoggedIn, setIsLoggedIn, hasHandle, setHasHandle, refreshUser: fetchUserInfo, logout}}>
            {children}
        </UserContext.Provider>
     )
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('컨텍스트 생성 도중 오류 발생');
  }
  return context;
}

