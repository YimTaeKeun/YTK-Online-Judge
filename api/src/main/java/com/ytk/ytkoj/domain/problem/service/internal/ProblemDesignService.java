package com.ytk.ytkoj.domain.problem.service.internal;

import com.ytk.ytkoj.domain.problem.dto.ProblemDesignCommandDTO;
import com.ytk.ytkoj.domain.problem.dto.ProblemDesignDTO;
import com.ytk.ytkoj.domain.problem.dto.ProblemDesignQueryDTO;
import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaEntity;
import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaRepository;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign.ProblemDesign;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign.ProblemDesignRepository;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemTag.ProblemTag;
import com.ytk.ytkoj.domain.problem.infra.jpa.problemTag.ProblemTagRepository;
import com.ytk.ytkoj.global.exception.NoResourceException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ProblemDesignService {


    private final ProblemDesignRepository problemDesignRepository;
    private final ProblemJpaRepository problemJpaRepository;


    /**
     *
     * @param tags 문자열로 알고리즘 이름들이 나열되어 들어옵니다.
     * @return
     */
    public List<ProblemDesignDTO> findAllByTagIn(List<String> tags) {
        List<ProblemDesignDTO> ans = new ArrayList<>();
        List<ProblemDesignQueryDTO> results = problemDesignRepository.findByProblemTagIn(tags);
        // 지금 results에는 같은 문제에 태그가 다르면 다른 인스턴스로 판단되므로 하나로 묶어 전달한다.
        Map<Long, ProblemDesignDTO> problemMap = new HashMap<>();
        results.forEach(
                each -> {
                    Long problemNumber = each.getProblemNumber();
                    if (!problemMap.containsKey(problemNumber))
                        problemMap.put(problemNumber, new ProblemDesignDTO(
                                each.getProblemNumber(),
                                each.getDifficulty(),
                                each.getCoreIdea(),
                                each.getConstraints(),
                                new ArrayList<>()
                        ));
                    problemMap.get(problemNumber).getTags().add(each.getTag());
                }
        );
        for(Map.Entry<Long, ProblemDesignDTO> each: problemMap.entrySet()){
            ans.add(each.getValue());
        }
        return ans;
    }

    public ProblemDesignCommandDTO save(ProblemDesignCommandDTO dto){

        ProblemJpaEntity problemJpaEntity = problemJpaRepository.findByProblemNumber(dto.getProblemNumber())
                .orElseThrow(() -> new NoResourceException("문제가 없습니다."));

        ProblemDesign save = problemDesignRepository.save(
                new ProblemDesign(
                        dto.getCoreIdea(),
                        dto.getConstraints(),
                        problemJpaEntity
                )
        );
        return ProblemDesignCommandDTO.builder()
                .problemNumber(dto.getProblemNumber())
                .coreIdea(save.getCoreIdea())
                .constraints(save.getConstraints())
                .build();
    }
}
