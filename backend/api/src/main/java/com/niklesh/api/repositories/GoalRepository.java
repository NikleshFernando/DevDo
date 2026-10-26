package com.niklesh.api.repositories;

import com.niklesh.api.entities.Goal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GoalRepository extends JpaRepository<Goal,Integer> {
}
