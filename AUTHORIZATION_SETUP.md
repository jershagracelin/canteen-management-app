# Authorization Setup Guide

## How to Add Authorized Admin Users

Only Gmail addresses listed in the authorization file can access the admin portal. Follow these steps:

### Step 1: Open the Configuration File
Navigate to `lib/auth-config.ts`

### Step 2: Add Gmail Addresses
Add the Gmail addresses of canteen owners to the `AUTHORIZED_ADMINS` array:

```typescript
export const AUTHORIZED_ADMINS = [
  "",
]
```

### Step 3: Save the File
After adding the Gmail addresses, save the file. The changes will take effect immediately.

### Important Notes:
- Only use Gmail addresses (emails ending with @gmail.com)
- Email addresses are case-insensitive
- Users must sign in with the exact Gmail address listed
- Remove any example emails before deploying to production

### Example for Your Canteens:
```typescript
export const AUTHORIZED_ADMINS = [
"",
]
```

### Testing Authorization:
1. Go to `/admin/login`
2. Enter an authorized Gmail address
3. Click "Sign In"
4. If authorized, you'll be redirected to the admin dashboard
5. If not authorized, you'll see an error message

### Security:
- Never share authorized Gmail addresses publicly
- Regularly review and update the list
- Remove access for users who no longer manage canteens
