package com.niklesh.api.services;

import com.niklesh.api.entities.Goal;
import com.niklesh.api.repositories.GoalRepository;
import org.springframework.stereotype.Service;

@Service
public class GoalService {

    GoalRepository goalRepository;

    GoalService(GoalRepository goalRepository){
        this.goalRepository = goalRepository;
    }

    public Goal createGoal(Goal goal){

       return goalRepository.save(goal);
    }
}
