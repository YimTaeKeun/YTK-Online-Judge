package com.ytk.ytkoj.domain.problem.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class ProblemDesignQueryDTO {
    private Long problemNumber;
    private Integer difficulty;
    private String coreIdea;
    private String constraints;
    private String tag;
}
