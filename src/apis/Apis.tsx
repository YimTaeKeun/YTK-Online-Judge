import { sendToServer } from "./ApiHandler";


/**
 * 문제 상세 정보 가져오기
 * @param problemId 문제 번호
*/
export const getProblemDetail = (problemId: number) => {
    const endPoint = `/problems/${problemId}`
    console.log(endPoint + "로 요청 보냄")
    return sendToServer(endPoint, "GET")
    .then((response) => {
        return response.data;
    })
    .catch((err) => {
        console.error("문제 상세 정보를 받아오는 데 실패했습니다:", err.response?.data || err.message)
        console.error("문제 상세 정보를 받아오는 데 실패했습니다:", err)
        return err;
    })
}

/**
 * 풀이 코드 제출
 * @param problemId 문제 번호
 * @param code 유저 코드
 * @param lang 제출 언어(python, java)
 * @returns 제출 정보
 */
export const submitSolution = (problemId: number, code: string, lang: string) => {
    const endPoint = `/submissions`
    const payload = {
        problemId: problemId,
        sourceCode: code,
        lang: lang
    }
    return sendToServer(endPoint, "POST", payload, undefined, true)
    .then((response) => {
        return response.data;
    })
    .catch((err) => {
        console.error("코드 제출 실패:", err.response?.data || err.message)
        console.error("코드 제출 실패:", err)
        return err;
    })
}

/**
 * 문제 리스트를 가져옵니다.
 * @param page 페이징 번호
 * @param problemName 필터링 할 문제 이름
 * @param tags 필터링 할 문제 이름
 * @param asc 오름차순 리스트
 * @param desc 내림차순 리스트
 * @returns 
 */
export const getProblemList = (page: number, problemName: string | null = null, tags: string | null = null, asc: string | null = null, desc: string | null = null) => {
    const endPoint = '/problems'
    return sendToServer(endPoint, "GET", null, {
        page: page, 
        problemName: problemName,
        tags: tags,
        asc: asc,
        desc: desc
    })
    .then((response) => {
        return response.data;
    })
    .catch((err) => {
        console.error("문제 목록을 받아오는 데 실패했습니다:", err.response?.data || err.message)
        console.error("문제 목록을 받아오는 데 실패했습니다:", err)
        return err;
    })
}

/**
 * 제출 현황
 * @param page 페이징 번호
 * @param handle 필터링 할 유저 핸들
 * @returns 
 */
export const getSubmissionList = (page: number, handle: string | null = null) => {
    const endPoint = '/submissions'
    return sendToServer(endPoint, "GET", null, { page: page, handle: handle })
    .then((response) => {
        return response.data;
    })
    .catch((err) => {
        console.error("제출 목록을 받아오는 데 실패했습니다:", err.response?.data || err.message)
        console.error("제출 목록을 받아오는 데 실패했습니다:", err)
        return err;
    })
}

/**
 * 유저 정보 가져오기
 * @param ac 액세스 토큰
 * @returns 
 */
export const getUserInfo = (ac: string | undefined = undefined) => {
    const accessToken = (!ac) ? localStorage.getItem('accessToken') : ac
    if (!accessToken){
        console.error("액세스 토큰이 존재하지 않습니다.")
        return Promise.reject(new Error("액세스 토큰이 존재하지 않습니다."));
    }
    const endPoint = '/users/me'
    return sendToServer(endPoint, "GET", undefined, undefined, true)
}

/**
 * 소셜 로그인 진행
 * @param service 로그인 서비스 이름
 * @param token 액세스 토큰
 * @param redirectUri 리다이렉트 uri
 * @returns 
 */
export const loginWithSocial = (service: string, token: string, redirectUri: string | null= null) => {
    const endPoint = '/auth/login'
    if(redirectUri) {
        return sendToServer(endPoint, "POST", { 
            service: service,
            token: token,
            redirectUri: redirectUri
        })
        .then((response) => {
            return response.data;
        })
        .catch((err) => {
            console.error("소셜 로그인 실패:", err.response?.data || err.message)
            console.error("소셜 로그인 실패:", err)
            return err;
        })
    }
    return sendToServer(endPoint, "POST", { service: service, token: token })
    .then((response) => {
        return response.data;
    })
    .catch((err) => {
        console.error("소셜 로그인 실패:", err.response?.data || err.message)
        console.error("소셜 로그인 실패:", err)
        return err;
    })
    
    
}

/**
 * 유저 핸들 중복 검사
 * @param handle 체크가 필요한 입력한 유저 이름
 * @returns 
 */
export const checkHandleAvailable = (handle: string) => {
    const endPoint = `/users/check-valid-handle`
    return sendToServer(endPoint, "GET", null, { handle: handle }, false)
}

/**
 * 유저 핸들을 설정합니다.
 * @param handle 유저 핸들
 * @returns 
 */
export const setUserHandle = (handle: string) => {
    const endPoint = `/users/handle`
    return sendToServer(endPoint, "POST", { handle: handle }, undefined, true)
}

/**
 * 로그아웃 합니다.
 * @param accessToken 액세스 토큰
 * @param refreshToken 리프레시 토큰
 * @returns 
 */
export const logoutUser = (accessToken: string, refreshToken: string) => {
    const endPoint = `/auth/logout`
    return sendToServer(endPoint, "POST", {accessToken: accessToken, refreshToken: refreshToken}, undefined, true)
}

/**
 * 제출 상세정보를 가져옵니다. 토큰 정보를 활용하여 요청을 보냅니다.
 * @param submitCode 
 * @returns 
 */
export const getSubmitDetail = (submitCode: string) => {
    const endPoint = `/submissions/detail`
    return sendToServer(endPoint, "GET", null, {sId: submitCode}, true)
}