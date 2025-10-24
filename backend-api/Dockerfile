# --- Etapa 1: Compilación (Build) ---
# Usamos una imagen de Maven con JDK 17 (asegúrate que coincida con tu proyecto)
FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /app

# Copiamos el pom.xml y descargamos dependencias
COPY pom.xml .
RUN mvn dependency:go-offline

# Copiamos el código fuente y compilamos el .jar
COPY src ./src
# Omitimos los tests para un build más rápido en Docker
RUN mvn package -DskipTests

# --- Etapa 2: Ejecución (Runtime) ---
# Usamos una imagen JRE (Java Runtime Environment) ligera para ejecutar
FROM eclipse-temurin:17-jre-focal
WORKDIR /app

# Exponemos el puerto 8000 (el que definimos en application.properties)
EXPOSE 8000

# --- ¡¡LÍNEA CRÍTICA!! ---
# Copiamos el .jar compilado desde la etapa 'builder'
# 'backend-api' es el <artifactId> en tu pom.xml
# '0.0.1-SNAPSHOT' es la versión por defecto
COPY --from=builder /app/target/backend-api-0.0.1-SNAPSHOT.jar app.jar

# Comando para ejecutar la aplicación Java
ENTRYPOINT ["java", "-jar", "app.jar"]