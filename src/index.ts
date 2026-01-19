import setupGoogleAuth from './Auth/google';
import { JWT } from 'google-auth-library';
import { readSheet } from './Services/google-sheet';

async function init(): Promise<void> {
  const authObject: JWT = await setupGoogleAuth();
  await readSheet(authObject);
}

init();
