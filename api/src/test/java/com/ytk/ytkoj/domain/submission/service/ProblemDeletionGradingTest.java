package com.ytk.ytkoj.domain.submission.service;

import com.ytk.ytkoj.domain.problem.domain.Problem;
import com.ytk.ytkoj.domain.problem.domain.ProblemStatus;
import com.ytk.ytkoj.domain.problem.dto.ProblemResponseMapper;
import com.ytk.ytkoj.domain.problem.infra.ProblemRepository;
import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaEntity;
import com.ytk.ytkoj.domain.problem.infra.jpa.problem.ProblemJpaRepository;
import com.ytk.ytkoj.domain.problem.service.admin.ProblemAdminServiceImpl;
import com.ytk.ytkoj.domain.problem.service.client.ProblemClientService;
import com.ytk.ytkoj.domain.submission.entity.RevealLevel;
import com.ytk.ytkoj.domain.submission.entity.Submission;
import com.ytk.ytkoj.domain.submission.entity.SubmissionStatus;
import com.ytk.ytkoj.domain.submission.repository.SubmissionRepository;
import com.ytk.ytkoj.domain.usr.domain.User;
import com.ytk.ytkoj.domain.usr.domain.UserRole;
import com.ytk.ytkoj.domain.usr.infra.jpa.UserJpaEntity;
import com.ytk.ytkoj.domain.usr.infra.jpa.UserJpaRepository;
import com.ytk.ytkoj.domain.usr.service.internal.UserInternalService;
import com.ytk.ytkoj.global.exception.NoResourceException;
import com.ytk.ytkoj.global.util.StringCompressor;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.mockito.AdditionalAnswers.returnsFirstArg;

@ExtendWith(MockitoExtension.class)
class ProblemDeletionGradingTest {
    private static final Long NUMBER = 1000L;

    @Mock ProblemRepository problems;
    @Mock ProblemJpaRepository problemEntities;
    @Mock SubmissionRepository submissions;
    @Mock CeleryTaskManager tasks;
    @Mock UserInternalService users;
    @Mock UserJpaRepository userEntities;
    @Mock StringCompressor compressor;
    @InjectMocks SubmissionService grading;

    @ParameterizedTest(name = "{0} 제출이 있는 문제를 삭제하면 SHUT_GRADING으로 전환하고 재제출을 차단한다")
    @EnumSource(value = SubmissionStatus.class, names = {"PENDING", "PROCESSING"})
    void deleteDuringGrading(SubmissionStatus status) {
        Problem problem = Problem.builder().problemNumber(NUMBER).status(ProblemStatus.ACCEPTED).build();
        ProblemJpaEntity entity = ProblemJpaEntity.builder().problemNumber(NUMBER).status(problem.getStatus()).build();
        when(problemEntities.findByProblemNumber(NUMBER)).thenReturn(Optional.of(entity));
        prepareSubmitter();

        submit();
        var saved = ArgumentCaptor.forClass(Submission.class);
        verify(submissions).save(saved.capture());
        Submission existing = saved.getValue();
        assertThat(existing.getStatus()).isEqualTo(SubmissionStatus.PENDING);
        existing.setStatus(status);
        when(submissions.findAllByProblemJpaEntity_ProblemNumberAndStatus(eq(NUMBER), any(SubmissionStatus.class)))
                .thenAnswer(query -> existing.getStatus() == query.getArgument(1) ? List.of(existing) : List.of());

        // 관리자 서비스에서 저장한 상태를 채점 서비스의 조회에도 반영한다.
        when(problems.findOne(NUMBER)).thenReturn(problem);
        when(problems.update(problem)).thenAnswer(invocation -> {
            entity.setStatus(problem.getStatus());
            return problem;
        });
        var admin = new ProblemAdminServiceImpl(problems, mock(ProblemClientService.class),
                mock(ProblemResponseMapper.class), grading);
        admin.deleteProblem(NUMBER);

        assertThat(entity.getStatus()).isEqualTo(ProblemStatus.SHUT_GRADING);
        verify(problems).update(problem);
        clearInvocations(submissions, tasks);
        assertSubmissionBlocked();
    }

    @Test
    void 채점이_차단된_문제는_신규_제출을_저장하거나_전송하지_않는다() {
        ProblemJpaEntity entity = ProblemJpaEntity.builder()
                .problemNumber(NUMBER).status(ProblemStatus.SHUT_GRADING).build();
        when(problemEntities.findByProblemNumber(NUMBER)).thenReturn(Optional.of(entity));
        prepareSubmitter();

        assertSubmissionBlocked();
    }

    private void prepareSubmitter() {
        User user = User.builder().userUuid("user").handle("tester").userRole(UserRole.CLIENT).build();
        // 차단 시에는 사용자 조회와 저장 전에 종료할 수 있다.
        lenient().when(users.getAuthenticateUser()).thenReturn(user);
        lenient().when(userEntities.findByUserUuid("user")).thenReturn(Optional.of(mock(UserJpaEntity.class)));
        lenient().when(submissions.save(any(Submission.class))).thenAnswer(returnsFirstArg());
    }

    private void assertSubmissionBlocked() {
        assertThatThrownBy(this::submit).isInstanceOf(NoResourceException.class);
        verify(submissions, never()).save(any(Submission.class));
        verifyNoInteractions(tasks);
    }

    private void submit() {
        grading.gradingCode(NUMBER, "python", "print(1)", RevealLevel.NO);
    }
}
