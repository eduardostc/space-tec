import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
};

let keycloakInstance = null;

export function getKeycloak() {
  if (!keycloakInstance) {
    keycloakInstance = new Keycloak(keycloakConfig);
  }
  return keycloakInstance;
}

export async function initKeycloak() {
  const kc = getKeycloak();
  try {
    const authenticated = await kc.init({
      onLoad: 'check-sso',
      silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
      checkLoginIframe: false,
    });
    return { authenticated, keycloak: kc };
  } catch (error) {
    console.warn('Keycloak init failed (expected in dev without Keycloak):', error);
    return { authenticated: false, keycloak: kc };
  }
}

export function login() {
  const kc = getKeycloak();
  kc.login({ 
    scope: 'openid profile email',
    redirectUri: import.meta.env.VITE_KEYCLOAK_REDIRECT_URI || window.location.origin
  });
}

export function logout() {
  const kc = getKeycloak();
  localStorage.removeItem('access_token');
  kc.logout({ redirectUri: window.location.origin });
}

export function getToken() {
  const kc = getKeycloak();
  return kc.token;
}

export function isAuthenticated() {
  const kc = getKeycloak();
  return kc.authenticated || false;
}
