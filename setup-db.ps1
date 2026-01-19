# Script to setup PostgreSQL database
# Run this after installing PostgreSQL

$env:PGPASSWORD = "postgres"
psql -U postgres -c "CREATE DATABASE muoi_deutsch;"
Write-Host "Database muoi_deutsch created successfully!" -ForegroundColor Green
