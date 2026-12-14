Set-Location $PSScriptRoot

$env:DB_USERNAME = "root"

if (-not $env:DB_PASSWORD) {
    $env:DB_PASSWORD = [System.Net.NetworkCredential]::new(
        "",
        (Read-Host "Enter MySQL password" -AsSecureString)
    ).Password
}

if (-not $env:JWT_SECRET) {
    $key = New-Object byte[] 32
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $rng.GetBytes($key)
    $env:JWT_SECRET = [Convert]::ToBase64String($key)
    $rng.Dispose()
}

Write-Host "Starting CareerLens AI Backend..." -ForegroundColor Green

.\mvnw.cmd spring-boot:run