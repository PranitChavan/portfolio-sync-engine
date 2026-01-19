import { JWT } from 'google-auth-library';
import 'dotenv/config';

export default async function setupGoogleAuth(): Promise<JWT> {
  const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

  const jwt = new JWT({
    email: process.env.client_email,
    key: process.env.private_key?.replace(/\\n/g, '\n'),
    scopes: SCOPES,
  });

  console.log(process.env.private_key?.replace(/\\n/g, '\n'));

  return jwt;
}
