package com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign;

import com.ytk.ytkoj.domain.problem.dto.ProblemDesignQueryDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProblemDesignRepository extends JpaRepository<ProblemDesign, Long> {

    /**
     * 아래 OR 조건으로 1차 필터링을 진행합니다. (2차 필터링: coreIdea 코사인 유사도 비교 (워커), 3차 필터링: AI 활용 유사도 비교 (워커))
     * 아래 쿼리 설명하자면
     * 1. ProblemDesign과 Problem 이너 조인
     * 2. Problem과 ProblemTag 이너 조인
     * 3. ProblemTag와 Tag 이너 조인
     * 4. ProblemTag와 연결된 Problem과 일치하고 tags 이름들 중 하나라도 들고 있는지 검사하여 그 ProblemDesign만 추출
     * @param tags
     * @return
     */
    @Query("""
              SELECT new com.ytk.ytkoj.domain.problem.dto.ProblemDesignQueryDTO(
                  p.problemNumber,
                  p.difficulty,
                  pd.coreIdea,
                  pd.constraints,
                  t.tagName
              )
              FROM ProblemDesign AS pd
              JOIN pd.problem p
              JOIN ProblemTag pt ON pt.problemJpaEntity = p
              JOIN pt.tag t
              WHERE EXISTS (
                         SELECT 1 FROM ProblemTag filterPt
                         JOIN filterPt.tag AS ft
                         WHERE filterPt.problemJpaEntity = p
                                    AND ft.tagName IN :tags
              )
           """)
    List<ProblemDesignQueryDTO> findByProblemTagIn(List<String> tags);

}
