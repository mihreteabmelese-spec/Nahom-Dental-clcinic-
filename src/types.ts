export interface Location {
  id: string;
  name: string;
  addressLine1: string;
  addressLine2: string;
}

export const clinicLocations: Location[] = [
  { id: "sarbet", name: "Sarbet", addressLine1: "Adams Pavilion Bldg.", addressLine2: "4th Floor" },
  { id: "jemo1", name: "Jemo 1", addressLine1: "Kelela Bldg.", addressLine2: "4th Floor" },
  { id: "bisrate", name: "Bisrate Gabriel", addressLine1: "African Insurance Bldg.", addressLine2: "9th Floor" },
  { id: "airport", name: "Airport Dental Clinic", addressLine1: "Bole TK Building", addressLine2: "1st Floor" },
  { id: "cmc", name: "CMC", addressLine1: "St. Michael EEA Bldg.", addressLine2: "Ground Floor" },
  { id: "gurdsholla", name: "Gurd Sholla", addressLine1: "Ethiopian Athletics Federation Bldg.", addressLine2: "Ground Floor" },
];
