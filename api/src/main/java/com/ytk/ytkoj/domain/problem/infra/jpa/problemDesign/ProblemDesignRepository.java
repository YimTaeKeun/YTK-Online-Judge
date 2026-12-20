package com.ytk.ytkoj.domain.problem.infra.jpa.problemDesign;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProblemDesignRepository extends JpaRepository<ProblemDesign, Long> {

}
