const localAccountsKey = 'agro_local_auth';

export function evaluatePasswordPolicy(password = '') {
  const value = typeof password === 'string' ? password : '';
  const hasMinLength = value.length >= 6;
  const hasLetter = /[A-Za-zÀ-ÿ]/.test(value);
  const hasNumber = /\d/.test(value);
  return {
    hasMinLength,
    hasLetter,
    hasNumber,
    isValid: hasMinLength && hasLetter && hasNumber
  };
}

export function assertValidPassword(password) {
  if (!evaluatePasswordPolicy(password).isValid) {
    throw Object.assign(
      new Error('La contraseña debe tener al menos 6 caracteres e incluir letras y números.'),
      { code: 'auth/weak-password' }
    );
  }
}

async function hashLocalPassword(password, salt, iterations) {
  if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
    throw new Error('Tu navegador requiere un contexto seguro (HTTPS o localhost) para guardar credenciales.');
  }
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations,
    hash: 'SHA-256'
  }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
}

function getLocalAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(localAccountsKey) || '[]');
    return Array.isArray(accounts) ? accounts : [];
  } catch (error) {
    console.error('Could not read local account records:', error);
    throw new Error('No se pudieron leer las cuentas guardadas en este navegador.');
  }
}

export async function registerLocally(name, email, password) {
  assertValidPassword(password);
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getLocalAccounts();
  if (accounts.some(account => account.email === normalizedEmail)) {
    throw Object.assign(new Error('Ya existe una cuenta con ese correo.'), { code: 'auth/email-already-in-use' });
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iterations = 120000;
  const passwordHash = await hashLocalPassword(password, salt, iterations);
  const user = {
    uid: `local-${crypto.randomUUID()}`,
    email: normalizedEmail,
    displayName: name.trim()
  };
  accounts.push({
    ...user,
    salt: Array.from(salt, byte => byte.toString(16).padStart(2, '0')).join(''),
    iterations,
    passwordHash
  });
  localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
  return user;
}

export async function loginLocally(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = getLocalAccounts().find(item => item.email === normalizedEmail);
  if (!account) {
    throw Object.assign(new Error('El correo o la contraseña no son correctos.'), { code: 'auth/invalid-credential' });
  }

  const salt = Uint8Array.from(account.salt.match(/.{2}/g), byte => parseInt(byte, 16));
  const passwordHash = await hashLocalPassword(password, salt, account.iterations);
  if (passwordHash !== account.passwordHash) {
    throw Object.assign(new Error('El correo o la contraseña no son correctos.'), { code: 'auth/invalid-credential' });
  }
  return { uid: account.uid, email: account.email, displayName: account.displayName };
}

export async function resetLocalPassword(email, newPassword) {
  assertValidPassword(newPassword);
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getLocalAccounts();
  const account = accounts.find(item => item.email === normalizedEmail);
  if (!account) {
    throw Object.assign(new Error('No encontramos una cuenta registrada con ese correo.'), { code: 'auth/user-not-found' });
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iterations = 120000;
  account.salt = Array.from(salt, byte => byte.toString(16).padStart(2, '0')).join('');
  account.iterations = iterations;
  account.passwordHash = await hashLocalPassword(newPassword, salt, iterations);
  localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
  return { uid: account.uid, email: account.email, displayName: account.displayName };
}

export function getAuthErrorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'Ya existe una cuenta con ese correo. Inicia sesión.',
    'auth/invalid-email': 'El correo electrónico no es válido.',
    'auth/invalid-credential': 'El correo o la contraseña no son correctos.',
    'auth/user-not-found': 'No encontramos una cuenta registrada con ese correo.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres e incluir letras y números.'
  };
  return messages[error?.code] || error?.message || 'No se pudo autenticar la cuenta en este navegador.';
}
