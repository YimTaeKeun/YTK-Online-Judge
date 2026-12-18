package com.ytk.ytkoj.domain.problem.domain;

public enum ProblemStatus {
    PENDING, // 검수중
    ACCEPTED, // 검수완료
    SHUT_GRADING, // 채점 차단
    REMOVED // 삭제됨
}
