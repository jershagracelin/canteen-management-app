export const ADMIN_CANTEEN_MAP: Record<string, string> = {
  "c2c@gmail.com": "1", // C2C Canteen
  "apurva@gamil.com": "2", // Apurva Canteen
  "chillout1@gamil.com": "3", // Chillout 1
  "chillout2@gamil.com": "4", // Chillout 2
  "teatime@gmail.com": "5", // Tea Time
  "teaexpress@gmail.com": "6", // Tea Express
  "maincanteen@gamil.com": "7", // Main Canteen
  "mess@gmail.com": "8", // College Mess
}

export const AUTHORIZED_ADMINS = Object.keys(ADMIN_CANTEEN_MAP)

export function isAuthorizedAdmin(email: string): boolean {
  return AUTHORIZED_ADMINS.includes(email.toLowerCase())
}

export function getCanteenIdForAdmin(email: string): string | null {
  return ADMIN_CANTEEN_MAP[email.toLowerCase()] || null
}

export function getCanteenNameForAdmin(email: string): string {
  const canteenId = getCanteenIdForAdmin(email)
  const canteenNames: Record<string, string> = {
    "1": "C2C Canteen",
    "2": "Apurva Canteen",
    "3": "Chillout 1",
    "4": "Chillout 2",
    "5": "Tea Time",
    "6": "Tea Express",
    "7": "Main Canteen",
    "8": "College Mess",
  }
  return canteenId ? canteenNames[canteenId] : "Unknown"
}
