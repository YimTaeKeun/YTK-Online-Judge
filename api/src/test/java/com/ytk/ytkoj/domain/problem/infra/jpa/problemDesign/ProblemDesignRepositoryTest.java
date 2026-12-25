package com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign;

import com.ytk.ytkoj.domain.problem.dto.ProblemDesignQueryDTO;
import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaEntity;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemTag.ProblemTag;
import com.ytk.ytkoj.domain.problem.infra.jpa.tag.Tag;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.tuple;

@DataJpaTest(properties = {
        "spring.jpa.database=h2",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "spring.jpa.properties.hibernate.auto_quote_keyword=true"
})
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
class ProblemDesignRepositoryTest {

    @Autowired TestEntityManager em;
    @Autowired ProblemDesignRepository repository;

    @Test
    @DisplayName("검색 태그 중 하나라도 일치하면 해당 문제의 모든 태그와 설계 정보를 조회한다")
    void returnsAllTagsForProblemsMatchingAnyTag() {
        Tag bfs = em.persist(new Tag("bfs"));
        Tag dfs = em.persist(new Tag("dfs"));
        Tag graph = em.persist(new Tag("graph"));
        persistDesign(persistProblem(1000L, 5, bfs, graph), "최단 거리", "N <= 100");
        persistDesign(persistProblem(1001L, 3, dfs), "트리 순회", "N <= 50");
        persistDesign(persistProblem(1002L, 4, graph), "연결성", "N <= 10");
        persistProblem(1003L, 2, bfs); // 설계도가 없는 문제
        em.flush();
        em.clear();

        List<ProblemDesignQueryDTO> result = repository.findByProblemTagIn(List.of("bfs", "dfs"));

        assertThat(result)
                .extracting(ProblemDesignQueryDTO::getProblemNumber, ProblemDesignQueryDTO::getDifficulty,
                        ProblemDesignQueryDTO::getCoreIdea, ProblemDesignQueryDTO::getConstraints,
                        ProblemDesignQueryDTO::getTag)
                .containsExactlyInAnyOrder(
                        tuple(1000L, 5, "최단 거리", "N <= 100", "bfs"),
                        tuple(1000L, 5, "최단 거리", "N <= 100", "graph"),
                        tuple(1001L, 3, "트리 순회", "N <= 50", "dfs")
                );
    }

    @Test
    @DisplayName("한 문제에서 검색 태그가 여러 개 일치해도 각 태그는 한 행씩만 반환한다")
    void doesNotMultiplyRowsForMultipleMatches() {
        Tag bfs = em.persist(new Tag("bfs"));
        Tag graph = em.persist(new Tag("graph"));
        persistDesign(persistProblem(1000L, 5, bfs, graph), "최단 거리", "N <= 100");
        em.flush();
        em.clear();

        assertThat(repository.findByProblemTagIn(List.of("bfs", "graph")))
                .extracting(ProblemDesignQueryDTO::getTag)
                .containsExactlyInAnyOrder("bfs", "graph");
    }

    @Test
    @DisplayName("일치하는 태그가 없으면 빈 리스트를 반환한다")
    void returnsEmptyListWhenNoTagMatches() {
        Tag bfs = em.persist(new Tag("bfs"));
        persistDesign(persistProblem(1000L, 5, bfs), "최단 거리", "N <= 100");
        em.flush();
        em.clear();

        assertThat(repository.findByProblemTagIn(List.of("dp"))).isEmpty();
    }

    private ProblemJpaEntity persistProblem(long number, int difficulty, Tag... tags) {
        ProblemJpaEntity problem = em.persist(ProblemJpaEntity.builder()
                .problemNumber(number)
                .difficulty(difficulty)
                .build());
        for (Tag tag : tags) {
            em.persist(new ProblemTag(problem, tag));
        }
        return problem;
    }

    private void persistDesign(ProblemJpaEntity problem, String coreIdea, String constraints) {
        ProblemDesign design = new ProblemDesign();
        ReflectionTestUtils.setField(design, "problem", problem);
        ReflectionTestUtils.setField(design, "coreIdea", coreIdea);
        ReflectionTestUtils.setField(design, "constraints", constraints);
        em.persist(design);
    }
}
