package com.ytk.ytkoj.domain.problem.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.ArrayList;
import java.util.List;

@AllArgsConstructor
@Getter
public class ProblemDesignDTO {
    private Long problemNumber;
    private Integer difficulty;
    private String coreIdea;
    private String constraints;
    private List<String> tags = new ArrayList<>();
}
