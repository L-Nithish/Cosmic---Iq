package com.cosmiciq.controller;

import com.cosmiciq.entity.Skill;
import com.cosmiciq.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class SkillController {

    private final SkillRepository skillRepository;

    @GetMapping
    public ResponseEntity<List<Skill>> getAllSkills() {
        log.info("Fetching all available skills...");
        List<Skill> skills = skillRepository.findAll();
        return ResponseEntity.ok(skills);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Skill> createSkill(@RequestBody Skill skill) {
        log.info("Creating new skill: {}", skill.getName());
        if (skillRepository.existsByName(skill.getName())) {
            throw new RuntimeException("Skill already exists");
        }
        Skill saved = skillRepository.save(skill);
        return ResponseEntity.ok(saved);
    }
}
