# 🔐 OAuth Setup Guide

Yes, getting Client IDs and Secrets for Google and GitHub is **100% FREE** for development and most production apps.

## 1. Google OAuth Setup (Free)

### Step 1: Create a Project
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Click the project dropdown (top left) and select **"New Project"**.
3.  Name it `CodeSensei` and click **Create**.

### Step 2: Configure Consent Screen
1.  In the left sidebar, go to **APIs & Services** > **OAuth consent screen**.
2.  Select **External** (unless you have a Google Workspace organization) and click **Create**.
3.  Fill in:
    -   **App Name**: CodeSensei
    -   **Support Email**: Your email
    -   **Developer Contact Info**: Your email
4.  Click **Save and Continue** (skip Scopes and Test Users for now).

### Step 3: Create Credentials
1.  Go to **APIs & Services** > **Credentials**.
2.  Click **+ CREATE CREDENTIALS** > **OAuth client ID**.
3.  **Application Type**: Select **Web application**.
4.  **Name**: `CodeSensei Web`.
5.  **Authorized JavaScript origins**:
    -   `http://localhost:3000`
6.  **Authorized redirect URIs**:
    -   `http://localhost:3001/auth/google/callback` (Backend Callback)
7.  Click **Create**.
8.  **Copy your Client ID and Client Secret**.

---

## 2. GitHub OAuth Setup (Free)

### Step 1: Register New App
1.  Go to [GitHub Developer Settings](https://github.com/settings/developers).
2.  Click **"New OAuth App"**.

### Step 2: Fill Details
1.  **Application Name**: `CodeSensei`
2.  **Homepage URL**: `http://localhost:3000`
3.  **Authorization callback URL**: `http://localhost:3001/auth/github/callback`
4.  Click **Register application**.

### Step 3: Get Secrets
1.  You will see the **Client ID** immediately.
2.  Click **"Generate a new client secret"** to get your Secret.

---

## 3. Configuring CodeSensei
Add these to your `services/auth/.env` file:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3001/auth/github/callback
```
