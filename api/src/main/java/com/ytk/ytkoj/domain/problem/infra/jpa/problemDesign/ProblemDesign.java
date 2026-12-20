package com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign;

import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaEntity;
import jakarta.persistence.*;

/**
 * 문제 설계도 입니다.
 */
@Entity
public class ProblemDesign {
    @Id
    @GeneratedValue
    private Long id;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String coreIdea;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String constraints;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id", unique = true, nullable = false)
    private ProblemJpaEntity problem;
}
