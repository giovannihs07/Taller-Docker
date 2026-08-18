# Imagen liviana solo con el JRE (no necesitamos Maven aquí,
# el .jar ya se compila antes con .\mvnw.cmd clean package)
FROM eclipse-temurin:17-jre

WORKDIR /app

# Instalamos curl para poder usarlo en el HEALTHCHECK
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

COPY target/UserApp-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9092

HEALTHCHECK --interval=10s --timeout=5s --start-period=25s --retries=6 \
  CMD curl -f http://localhost:9092/actuator/health || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
