package com.ytk.ytkoj.domain.submission.repository;

import com.ytk.ytkoj.domain.submission.entity.RevealLevel;
import com.ytk.ytkoj.domain.submission.entity.Submission;
import com.ytk.ytkoj.domain.submission.entity.SubmissionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    Optional<Submission> findBySubmissionId(String submissionId);

    Page<Submission> findAll(Pageable pageable);

    Page<Submission> findAllByUser_Handle(String userHandle, Pageable pageable);

    // 문제의 특정 상태를 가진 채점 현황을 가져옵니다.
    List<Submission> findAllByProblemJpaEntity_ProblemNumberAndStatus(Long problemJpaEntityProblemNumber, SubmissionStatus status);

    Optional<Submission> findBySubmissionIdAndRevealLevelNotContains(String submissionId, RevealLevel revealLevel);
}
