// 서버와의 직접적인 통신을 담당합니다.
// GET, POST, PUT, DELETE 기능을 구현가능합니다.

import axios from "axios"
const SERVER_URL = import.meta.env.VITE_SERVER_URL
// 상대 경로 사용: 로컬과 서버 모두 현재 호스트:포트의 /api로 자동 연결
// const SERVER_URL = "/api"

// const accessToken = localStorage.getItem('accessToken') // 액세스 토큰을 가져옵니다.

const api = axios.create(
    {
        baseURL: SERVER_URL,
        withCredentials: false, // CORS 요청 시 쿠키를 포함하지 않도록 설정합니다.
        timeout: 10000, // 타임 아웃 시간 10초로 제한합니다. 
        headers: {
            'Content-Type': 'application/json',
            // 'Authorization': `Bearer ${accessToken}` // 인증 토큰 예시
        }
    }
)


export const sendToServer = (
    endPoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    body?: any, 
    params?: any,
    useAuth: boolean = false
) => {
    switch (method) {
        case 'GET':
            return GET(endPoint, params, useAuth)
        case 'POST':
            return POST(endPoint, body, useAuth)
        case 'PUT':
            return PUT(endPoint, body, useAuth)
        case 'DELETE':
            return DELETE(endPoint, useAuth)
    }
}

const GET = (url: string, params?: any, useAuth: boolean = false) => {
    if(useAuth){
        return api.get(url, {
            params: params,
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    }
    return api.get(url, {params: params})
}

const POST = (url: string, body?: any, useAuth: boolean = false) => {
    if(body === undefined) return api.post(url)
    if(useAuth) {
        return api.post(url, body, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    }
    return api.post(url, body)
}

const PUT = (url: string, body?: any, useAuth: boolean = false) => {
    if(body === undefined) return api.put(url)
    if(useAuth) {
        return api.put(url, body, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    }
    return api.put(url, body)
}

const DELETE = (url: string, useAuth: boolean = false) => {
    if(useAuth) {
        return api.delete(url, {
           headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    }
    return api.delete(url)
}