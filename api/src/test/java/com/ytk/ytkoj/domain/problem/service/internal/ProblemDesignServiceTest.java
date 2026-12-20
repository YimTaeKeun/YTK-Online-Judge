package com.ytk.ytkoj.domain.problem.service.internal;

import com.ytk.ytkoj.domain.problem.dto.ProblemDesignDTO;
import com.ytk.ytkoj.domain.problem.dto.ProblemDesignQueryDTO;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign.ProblemDesignRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProblemDesignServiceTest {

    @Mock ProblemDesignRepository repository;
    @InjectMocks ProblemDesignService service;

    @Test
    @DisplayName("일치하는 문제가 없으면 빈 리스트를 반환한다")
    void returnsEmptyListWhenNoProblemsMatch() {
        List<String> tags = List.of("dp");
        when(repository.findByProblemTagIn(tags)).thenReturn(List.of());

        assertThat(service.findAllByTagIn(tags)).isEmpty();
    }

    @Test
    @DisplayName("조회한 문제의 번호, 난이도, 핵심 아이디어, 제약 조건과 태그를 그대로 전달한다")
    void mapsDesignFields() {
        List<String> tags = List.of("bfs");
        when(repository.findByProblemTagIn(tags)).thenReturn(List.of(
                new ProblemDesignQueryDTO(1000L, 5, "최단 거리 탐색", "N <= 100", "bfs")
        ));

        assertThat(service.findAllByTagIn(tags)).singleElement().satisfies(design -> {
            assertThat(design.getProblemNumber()).isEqualTo(1000L);
            assertThat(design.getDifficulty()).isEqualTo(5);
            assertThat(design.getCoreIdea()).isEqualTo("최단 거리 탐색");
            assertThat(design.getConstraints()).isEqualTo("N <= 100");
            assertThat(design.getTags()).containsExactly("bfs");
        });
    }

    @Test
    @DisplayName("조회 행이 섞여 있어도 문제 번호별로 묶고 검색 조건에 없는 태그까지 유지한다")
    void groupsAllTagsByProblemNumber() {
        List<String> tags = List.of("bfs", "dfs");
        when(repository.findByProblemTagIn(tags)).thenReturn(List.of(
                new ProblemDesignQueryDTO(1000L, 5, "최단 거리 탐색", "N <= 100", "bfs"),
                new ProblemDesignQueryDTO(1001L, 3, "트리 순회", "N <= 50", "dfs"),
                new ProblemDesignQueryDTO(1000L, 5, "최단 거리 탐색", "N <= 100", "graph")
        ));

        List<ProblemDesignDTO> designs = service.findAllByTagIn(tags);

        assertThat(designs).satisfiesExactlyInAnyOrder(
                design -> {
                    assertThat(design.getProblemNumber()).isEqualTo(1000L);
                    assertThat(design.getTags()).containsExactlyInAnyOrder("bfs", "graph");
                },
                design -> {
                    assertThat(design.getProblemNumber()).isEqualTo(1001L);
                    assertThat(design.getTags()).containsExactly("dfs");
                }
        );
    }
}
