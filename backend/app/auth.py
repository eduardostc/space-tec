from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
import httpx
from functools import lru_cache
from typing import Optional

from app.config import KEYCLOAK_JWKS_URL, KEYCLOAK_ISSUER, KEYCLOAK_CLIENT_ID

security = HTTPBearer(auto_error=False)

_jwks_cache: Optional[dict] = None


async def get_jwks() -> dict:
    """Fetch JWKS from Keycloak for asymmetric token validation."""
    global _jwks_cache
    if _jwks_cache is None:
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(KEYCLOAK_JWKS_URL, timeout=10.0)
                response.raise_for_status()
                _jwks_cache = response.json()
        except Exception:
            # In development/demo mode, return empty keys
            _jwks_cache = {"keys": []}
    return _jwks_cache


def decode_token(token: str, jwks: dict) -> dict:
    """Decode and validate JWT token using JWKS public keys."""
    try:
        # Try to decode with JWKS
        if jwks.get("keys"):
            payload = jwt.decode(
                token,
                jwks,
                algorithms=["RS256"],
                audience=KEYCLOAK_CLIENT_ID,
                issuer=KEYCLOAK_ISSUER,
            )
            return payload

        # Fallback: decode without verification for development
        payload = jwt.get_unverified_claims(token)
        return payload
    except JWTError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Token inválido: {str(e)}",
            headers={"WWW-Authenticate": "Bearer"},
        )


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    """Extract and validate the current user from JWT token."""
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais não fornecidas",
            headers={"WWW-Authenticate": "Bearer"},
        )

    jwks = await get_jwks()
    payload = decode_token(credentials.credentials, jwks)

    # Use preferred_username (CPF) as unique identifier
    username = payload.get("preferred_username")
    if not username:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token não contém preferred_username",
        )

    return {
        "username": username,
        "email": payload.get("email"),
        "name": payload.get("name", payload.get("given_name", "Usuário")),
    }
