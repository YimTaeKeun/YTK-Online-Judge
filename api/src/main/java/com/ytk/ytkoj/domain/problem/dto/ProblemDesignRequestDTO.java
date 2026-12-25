package com.ytk.ytkoj.domain.problem.dto;

import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
public class ProblemDesignRequestDTO {
    private String coreIdea;
    private String constraints;
}
