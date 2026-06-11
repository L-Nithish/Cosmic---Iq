package com.cosmiciq.config;

import com.cosmiciq.entity.*;
import com.cosmiciq.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.*;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final SkillRepository skillRepository;
    private final EmployeeSkillRepository employeeSkillRepository;
    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository assessmentResultRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        log.info("Starting database initialization...");

        if (roleRepository.count() > 0) {
            log.info("Database already seeded. Skipping initial seeding.");
            return;
        }

        // 1. Initialize Roles
        Role adminRole = roleRepository.save(Role.builder().name("ROLE_ADMIN").description("Full platform administrative access").build());
        Role managerRole = roleRepository.save(Role.builder().name("ROLE_MANAGER").description("Managerial access for department tracking").build());
        Role employeeRole = roleRepository.save(Role.builder().name("ROLE_EMPLOYEE").description("Standard employee access").build());

        // 2. Initialize Departments
        Department engineering = departmentRepository.save(Department.builder().name("Engineering").description("Core product engineering and architecture").build());
        Department marketing = departmentRepository.save(Department.builder().name("Marketing").description("Brand strategy and digital marketing campaigns").build());
        Department hr = departmentRepository.save(Department.builder().name("Human Resources").description("Talent acquisition and workforce management").build());
        Department sales = departmentRepository.save(Department.builder().name("Sales").description("Enterprise sales and customer success").build());

        // 3. Initialize Skills
        List<Skill> skills = Arrays.asList(
                Skill.builder().name("Java").category("Technical").description("Backend development using Spring Boot and Java").build(),
                Skill.builder().name("React").category("Technical").description("Frontend UI engineering using React and TailwindCSS").build(),
                Skill.builder().name("TypeScript").category("Technical").description("Strictly typed JavaScript programming").build(),
                Skill.builder().name("PostgreSQL").category("Technical").description("Relational database design and query tuning").build(),
                Skill.builder().name("System Architecture").category("Technical").description("Distributed systems and microservice design").build(),
                Skill.builder().name("Project Management").category("Management").description("Agile methodologies, sprint planning, and JIRA").build(),
                Skill.builder().name("Leadership").category("Leadership").description("Team coordination, mentoring, and conflict resolution").build(),
                Skill.builder().name("Communication").category("Interpersonal").description("Written and verbal alignment across stakeholders").build()
        );
        skills = skillRepository.saveAll(skills);

        // Map skills by name for easy reference
        Map<String, Skill> skillMap = new HashMap<>();
        for (Skill s : skills) {
            skillMap.put(s.getName(), s);
        }

        // 4. Initialize Admin User & Profile
        User adminUser = userRepository.save(User.builder()
                .email("admin@cosmiciq.com")
                .password(passwordEncoder.encode("Password123"))
                .role(adminRole)
                .isActive(true)
                .build());

        Employee adminEmployee = employeeRepository.save(Employee.builder()
                .user(adminUser)
                .firstName("Dexter")
                .lastName("Architect")
                .email("admin@cosmiciq.com")
                .jobTitle("Chief Technology Officer")
                .department(engineering)
                .hireDate(LocalDate.of(2023, 1, 15))
                .status("ACTIVE")
                .build());

        // Set CTO as Manager of Engineering
        engineering.setManagerId(adminEmployee.getId());
        departmentRepository.save(engineering);

        // 5. Initialize Manager User & Profile
        User managerUser = userRepository.save(User.builder()
                .email("manager@cosmiciq.com")
                .password(passwordEncoder.encode("Password123"))
                .role(managerRole)
                .isActive(true)
                .build());

        Employee managerEmployee = employeeRepository.save(Employee.builder()
                .user(managerUser)
                .firstName("Sarah")
                .lastName("Connor")
                .email("manager@cosmiciq.com")
                .jobTitle("Engineering Director")
                .department(engineering)
                .manager(adminEmployee)
                .hireDate(LocalDate.of(2023, 6, 1))
                .status("ACTIVE")
                .build());

        // 6. Initialize Employee Users & Profiles
        List<String[]> employeesData = Arrays.asList(
                new String[]{"John", "Doe", "john.doe@cosmiciq.com", "Senior Software Engineer", "Engineering"},
                new String[]{"Alice", "Smith", "alice.smith@cosmiciq.com", "UI/UX Designer", "Marketing"},
                new String[]{"Bob", "Johnson", "bob.johnson@cosmiciq.com", "Talent Acquisition Manager", "Human Resources"},
                new String[]{"Jane", "Miller", "jane.miller@cosmiciq.com", "Enterprise Account Executive", "Sales"},
                new String[]{"Ethan", "Hunt", "ethan.hunt@cosmiciq.com", "Fullstack Developer", "Engineering"}
        );

        List<Employee> savedEmployees = new ArrayList<>();
        for (String[] emp : employeesData) {
            User empUser = userRepository.save(User.builder()
                    .email(emp[2])
                    .password(passwordEncoder.encode("Password123"))
                    .role(employeeRole)
                    .isActive(true)
                    .build());

            Department dept = departmentRepository.findByName(emp[4]).orElse(engineering);

            Employee employee = employeeRepository.save(Employee.builder()
                    .user(empUser)
                    .firstName(emp[0])
                    .lastName(emp[1])
                    .email(emp[2])
                    .jobTitle(emp[3])
                    .department(dept)
                    .manager(managerEmployee)
                    .hireDate(LocalDate.of(2024, 2, 10))
                    .status("ACTIVE")
                    .build());
            savedEmployees.add(employee);
        }

        // Set HR manager in department
        Optional<Employee> bob = savedEmployees.stream().filter(e -> e.getFirstName().equals("Bob")).findFirst();
        if (bob.isPresent()) {
            hr.setManagerId(bob.get().getId());
            departmentRepository.save(hr);
        }

        // 7. Seed Employee Skills
        // CTO Skills
        saveEmployeeSkill(adminEmployee, skillMap.get("System Architecture"), "EXPERT", 10.0, true);
        saveEmployeeSkill(adminEmployee, skillMap.get("Leadership"), "EXPERT", 8.0, true);
        saveEmployeeSkill(adminEmployee, skillMap.get("Java"), "EXPERT", 12.0, true);

        // Sarah Connor (Manager) Skills
        saveEmployeeSkill(managerEmployee, skillMap.get("Leadership"), "EXPERT", 6.0, true);
        saveEmployeeSkill(managerEmployee, skillMap.get("Project Management"), "EXPERT", 7.0, true);
        saveEmployeeSkill(managerEmployee, skillMap.get("Communication"), "EXPERT", 10.0, true);

        // John Doe Skills
        Employee john = savedEmployees.get(0);
        saveEmployeeSkill(john, skillMap.get("Java"), "ADVANCED", 5.0, true);
        saveEmployeeSkill(john, skillMap.get("PostgreSQL"), "INTERMEDIATE", 3.0, false);
        saveEmployeeSkill(john, skillMap.get("TypeScript"), "ADVANCED", 4.0, true);

        // Alice Smith Skills
        Employee alice = savedEmployees.get(1);
        saveEmployeeSkill(alice, skillMap.get("React"), "ADVANCED", 4.0, true);
        saveEmployeeSkill(alice, skillMap.get("Communication"), "INTERMEDIATE", 3.0, true);

        // Ethan Hunt Skills
        Employee ethan = savedEmployees.get(4);
        saveEmployeeSkill(ethan, skillMap.get("Java"), "INTERMEDIATE", 2.0, true);
        saveEmployeeSkill(ethan, skillMap.get("React"), "ADVANCED", 3.5, true);
        saveEmployeeSkill(ethan, skillMap.get("TypeScript"), "INTERMEDIATE", 2.5, false);

        // 8. Seed Assessments
        Assessment javaAssessment = assessmentRepository.save(Assessment.builder()
                .title("Advanced Java & Spring Boot")
                .description("Evaluates core Java concepts, multi-threading, Hibernate optimization, and Spring Boot security configurations.")
                .category("Software Engineering")
                .durationMinutes(45)
                .passingScore(70.0)
                .createdBy(adminUser)
                .build());

        Assessment reactAssessment = assessmentRepository.save(Assessment.builder()
                .title("Frontend Architecture with React & TS")
                .description("Tests knowledge of React 19, hooks lifecycle, context API, state management, and Framer Motion transitions.")
                .category("Software Engineering")
                .durationMinutes(30)
                .passingScore(75.0)
                .createdBy(adminUser)
                .build());

        Assessment designQuestionsJava = addQuestionsToAssessment(javaAssessment);
        Assessment designQuestionsReact = addQuestionsToAssessmentReact(reactAssessment);

        // 9. Seed Assessment Results (Completed and In-Progress)
        // John Doe Java Assessment
        assessmentResultRepository.save(AssessmentResult.builder()
                .assessment(javaAssessment)
                .employee(john)
                .score(85.00)
                .maxScore(100.00)
                .percentage(85.00)
                .status("PASSED")
                .completedAt(OffsetDateTime.now().minusDays(5))
                .build());

        // Ethan Hunt Java Assessment
        assessmentResultRepository.save(AssessmentResult.builder()
                .assessment(javaAssessment)
                .employee(ethan)
                .score(65.00)
                .maxScore(100.00)
                .percentage(65.00)
                .status("FAILED")
                .completedAt(OffsetDateTime.now().minusDays(3))
                .build());

        // Alice Smith React Assessment
        assessmentResultRepository.save(AssessmentResult.builder()
                .assessment(reactAssessment)
                .employee(alice)
                .score(90.00)
                .maxScore(100.00)
                .percentage(90.00)
                .status("PASSED")
                .completedAt(OffsetDateTime.now().minusDays(2))
                .build());

        // Ethan Hunt React Assessment (In Progress)
        assessmentResultRepository.save(AssessmentResult.builder()
                .assessment(reactAssessment)
                .employee(ethan)
                .maxScore(100.00)
                .status("IN_PROGRESS")
                .build());

        log.info("Database seeding successfully completed.");
    }

    private void saveEmployeeSkill(Employee emp, Skill skill, String level, double exp, boolean verified) {
        employeeSkillRepository.save(EmployeeSkill.builder()
                .id(new EmployeeSkillId(emp.getId(), skill.getId()))
                .employee(emp)
                .skill(skill)
                .proficiencyLevel(level)
                .yearsOfExperience(exp)
                .verified(verified)
                .build());
    }

    private Assessment addQuestionsToAssessment(Assessment assessment) {
        List<AssessmentQuestion> questions = Arrays.asList(
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("Which annotation is used to auto-wire beans in Spring Boot?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(25)
                        .build(),
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("What does @Transactional do on a method in Spring Boot?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(25)
                        .build(),
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("Which JPA state represents an entity retrieved from db but changes are not tracked yet or session is closed?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(25)
                        .build(),
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("How is a stateless REST API typically secured using standard JWT filters?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(25)
                        .build()
        );

        questions.get(0).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(0)).optionText("@Autowired").correct(true).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("@Inject").correct(false).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("@Resource").correct(false).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("@Service").correct(false).build()
        ));

        questions.get(1).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(1)).optionText("Wraps the method execution in a database transaction").correct(true).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Asynchronously runs the method").correct(false).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Secures the method with RBAC").correct(false).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Validates method parameters").correct(false).build()
        ));

        questions.get(2).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(2)).optionText("Detached").correct(true).build(),
                QuestionOption.builder().question(questions.get(2)).optionText("Managed").correct(false).build(),
                QuestionOption.builder().question(questions.get(2)).optionText("Transient").correct(false).build(),
                QuestionOption.builder().question(questions.get(2)).optionText("Removed").correct(false).build()
        ));

        questions.get(3).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(3)).optionText("Reading the Authorization Bearer header, validating token signature, and setting security context").correct(true).build(),
                QuestionOption.builder().question(questions.get(3)).optionText("Storing tokens in HTTPSession cookie").correct(false).build(),
                QuestionOption.builder().question(questions.get(3)).optionText("Querying database on every single route call inside CORS").correct(false).build(),
                QuestionOption.builder().question(questions.get(3)).optionText("Encrypting password inside Spring Boot configuration file").correct(false).build()
        ));

        assessment.getQuestions().addAll(questions);
        return assessmentRepository.save(assessment);
    }

    private Assessment addQuestionsToAssessmentReact(Assessment assessment) {
        List<AssessmentQuestion> questions = Arrays.asList(
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("In React 18/19, what hook is used to cache a function definition between re-renders?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(50)
                        .build(),
                AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText("What does Framer Motion's AnimatePresence enable?")
                        .questionType("MULTIPLE_CHOICE")
                        .points(50)
                        .build()
        );

        questions.get(0).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(0)).optionText("useCallback").correct(true).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("useMemo").correct(false).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("useEffect").correct(false).build(),
                QuestionOption.builder().question(questions.get(0)).optionText("useRef").correct(false).build()
        ));

        questions.get(1).setOptions(Arrays.asList(
                QuestionOption.builder().question(questions.get(1)).optionText("Enables exit animations for components when they are removed from the React tree").correct(true).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Allows rendering of canvas elements").correct(false).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Tracks scroll location of browser").correct(false).build(),
                QuestionOption.builder().question(questions.get(1)).optionText("Coordinates animations with native CSS keyframes").correct(false).build()
        ));

        assessment.getQuestions().addAll(questions);
        return assessmentRepository.save(assessment);
    }
}
