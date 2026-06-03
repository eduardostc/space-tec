import os
from dotenv import load_dotenv

load_dotenv()

# Keycloak
KEYCLOAK_SERVER_URL = os.getenv("KEYCLOAK_SERVER_URL", "https://login.recife.pe.gov.br/auth")
KEYCLOAK_REALM = os.getenv("KEYCLOAK_REALM", "recife")
KEYCLOAK_CLIENT_ID = os.getenv("KEYCLOAK_CLIENT_ID", "balcao-conecta")
KEYCLOAK_CLIENT_SECRET = os.getenv("KEYCLOAK_CLIENT_SECRET", "95bc01da-9732-452a-8964-6a19a5225cc1")
KEYCLOAK_SCOPE = os.getenv("KEYCLOAK_SCOPE", "openid profile email")

KEYCLOAK_JWKS_URL = f"{KEYCLOAK_SERVER_URL}/realms/{KEYCLOAK_REALM}/protocol/openid-connect/certs"
KEYCLOAK_ISSUER = f"{KEYCLOAK_SERVER_URL}/realms/{KEYCLOAK_REALM}"

# Database
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./data/recife_spacetech.db")

# CORS
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

# Server
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))
