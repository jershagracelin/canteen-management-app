export interface Canteen {
  id: string
  name: string
  location: string
  isOpen: boolean
  openTime: string
  closeTime: string
  lastUpdated: string
  updatedBy: string
}

export const CANTEENS: Canteen[] = [
  {
    id: "1",
    name: "C2C Canteen",
    location: "Academic Block",
    isOpen: false,
    openTime: "08:00",
    closeTime: "20:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "2",
    name: "Apurva Canteen",
    location: "Near Library",
    isOpen: false,
    openTime: "07:00",
    closeTime: "22:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "3",
    name: "Chillout 1",
    location: "Hostel Area",
    isOpen: false,
    openTime: "09:00",
    closeTime: "23:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "4",
    name: "Chillout 2",
    location: "Sports Complex",
    isOpen: false,
    openTime: "09:00",
    closeTime: "23:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "5",
    name: "Tea Time",
    location: "Main Gate",
    isOpen: false,
    openTime: "06:00",
    closeTime: "21:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "6",
    name: "Tea Express",
    location: "Department Block",
    isOpen: false,
    openTime: "07:00",
    closeTime: "19:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "7",
    name: "Main Canteen",
    location: "Central Campus",
    isOpen: false,
    openTime: "07:00",
    closeTime: "22:00",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
  {
    id: "8",
    name: "College Mess",
    location: "Hostel Premises",
    isOpen: false,
    openTime: "06:30",
    closeTime: "21:30",
    lastUpdated: new Date().toISOString(),
    updatedBy: "System",
  },
]
