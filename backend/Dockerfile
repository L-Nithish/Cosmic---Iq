# Build stage
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /home/app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:17-jre-jammy
WORKDIR /usr/local/lib
COPY --from=build /home/app/target/cosmic-iq-backend-0.0.1-SNAPSHOT.jar cosmic-iq-backend.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "cosmic-iq-backend.jar"]
