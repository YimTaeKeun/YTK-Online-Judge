package com.ytk.ytkoj.domain.problem.dto;

import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
public class ProblemDesignCommandDTO {
    private Long problemNumber;
    private String coreIdea;
    private String constraints;
}
