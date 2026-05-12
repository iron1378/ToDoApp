# Script de lancement du backend Spring Boot
# Télécharge Maven automatiquement si non installé

$mavenVersion = "3.9.6"
$mavenHome = "$env:USERPROFILE\.m2\apache-maven-$mavenVersion"
$mvnCmd = "$mavenHome\bin\mvn.cmd"

# Vérifie si Maven est déjà téléchargé
if (-not (Test-Path $mvnCmd)) {
    Write-Host "Maven non trouvé. Téléchargement de Apache Maven $mavenVersion..." -ForegroundColor Cyan

    $url     = "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
    $zipFile = "$env:TEMP\apache-maven-$mavenVersion-bin.zip"

    try {
        Invoke-WebRequest -Uri $url -OutFile $zipFile -UseBasicParsing
        Write-Host "Extraction..." -ForegroundColor Cyan
        Expand-Archive -Path $zipFile -DestinationPath "$env:USERPROFILE\.m2" -Force
        Remove-Item $zipFile
        Write-Host "Maven $mavenVersion installé dans $mavenHome" -ForegroundColor Green
    } catch {
        Write-Host "Erreur de téléchargement: $_" -ForegroundColor Red
        Write-Host "Télécharge Maven manuellement sur https://maven.apache.org/download.cgi" -ForegroundColor Yellow
        exit 1
    }
} else {
    Write-Host "Maven trouvé: $mavenHome" -ForegroundColor Green
}

Write-Host "Lancement du backend Spring Boot..." -ForegroundColor Cyan
Write-Host "API disponible sur http://localhost:8080" -ForegroundColor Green
Write-Host "Ctrl+C pour arrêter" -ForegroundColor Yellow
Write-Host ""

# Lance Spring Boot avec Maven
& $mvnCmd spring-boot:run
