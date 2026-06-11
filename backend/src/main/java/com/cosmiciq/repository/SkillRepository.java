package com.cosmiciq.repository;

import com.cosmiciq.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SkillRepository extends JpaRepository<Skill, UUID> {
    Optional<Skill> findByName(String name);
    List<Skill> findByCategory(String category);
    boolean existsByName(String name);
}
