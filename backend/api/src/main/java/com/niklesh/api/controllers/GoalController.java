package com.niklesh.api.controllers;

import com.niklesh.api.entities.Goal;
import com.niklesh.api.services.GoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/v1/goal")
public class GoalController {

    @Autowired
    GoalService goalService;

    @PostMapping("/create")
    public Goal createGoal(@RequestBody Goal goal){

        return goalService.createGoal(goal);
    }
}
