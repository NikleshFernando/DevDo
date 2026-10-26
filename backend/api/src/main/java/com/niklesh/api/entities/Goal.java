package com.niklesh.api.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "goals")
@NoArgsConstructor
@AllArgsConstructor
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(unique = true,nullable = false)
    private Integer id;

    @Column(nullable = false)
    private int uid;

    @Column(nullable = false)
    private String subject;

    @Column(name = "priority_level",nullable = false)
    private int priorityLevel;

    @Column(nullable = false)
    private String description;
}
