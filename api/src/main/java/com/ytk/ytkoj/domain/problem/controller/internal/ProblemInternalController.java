package com.ytk.ytkoj.domain.problem.controller.internal;

import com.ytk.ytkoj.domain.problem.dto.ProblemDesignDTO;
import com.ytk.ytkoj.domain.problem.service.internal.ProblemDesignService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 워커에서만 사용하는 컨트롤러 입니다.
 */
@RestController
@RequestMapping("/internal/problem")
@RequiredArgsConstructor
public class ProblemInternalController {

    private final ProblemDesignService problemDesignService;

    @GetMapping("/design")
    public ResponseEntity<List<ProblemDesignDTO>> getProblemDesigns(
            @RequestParam(required = true) List<String> tags // 스프링이 알아서 콤마는 구분해준다.
    ){
        List<ProblemDesignDTO> response = problemDesignService.findAllByTagIn(tags);
        return ResponseEntity.ok(response);
    }
}
