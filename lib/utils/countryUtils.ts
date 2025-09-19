// Country codes and their corresponding ID types
export const COUNTRY_CONFIG = {
  'IN': {
    name: 'India',
    idType: 'Aadhar',
    idFormat: /^\d{12}$/,
    placeholder: '12-digit Aadhar number'
  },
  'US': {
    name: 'United States',
    idType: 'SSN',
    idFormat: /^\d{3}-\d{2}-\d{4}$/,
    placeholder: 'XXX-XX-XXXX'
  },
  'GB': {
    name: 'United Kingdom',
    idType: 'NHS Number',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit NHS number'
  },
  'CA': {
    name: 'Canada',
    idType: 'SIN',
    idFormat: /^\d{3}-\d{3}-\d{3}$/,
    placeholder: 'XXX-XXX-XXX'
  },
  'AU': {
    name: 'Australia',
    idType: 'Medicare',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit Medicare number'
  },
  'DE': {
    name: 'Germany',
    idType: 'Health Insurance',
    idFormat: /^[A-Z0-9]{10}$/,
    placeholder: '10-character health insurance ID'
  },
  'FR': {
    name: 'France',
    idType: 'Sécurité Sociale',
    idFormat: /^\d{13}$/,
    placeholder: '13-digit social security number'
  },
  'BR': {
    name: 'Brazil',
    idType: 'CPF',
    idFormat: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
    placeholder: 'XXX.XXX.XXX-XX'
  },
  'MX': {
    name: 'Mexico',
    idType: 'CURP',
    idFormat: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/,
    placeholder: '18-character CURP'
  },
  'JP': {
    name: 'Japan',
    idType: 'My Number',
    idFormat: /^\d{12}$/,
    placeholder: '12-digit My Number'
  },
  'CN': {
    name: 'China',
    idType: 'ID Card',
    idFormat: /^\d{18}$/,
    placeholder: '18-digit ID card number'
  },
  'RU': {
    name: 'Russia',
    idType: 'SNILS',
    idFormat: /^\d{3}-\d{3}-\d{3}\s\d{2}$/,
    placeholder: 'XXX-XXX-XXX XX'
  },
  'SA': {
    name: 'Saudi Arabia',
    idType: 'National ID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit national ID'
  },
  'AE': {
    name: 'UAE',
    idType: 'Emirates ID',
    idFormat: /^\d{3}-\d{4}-\d{7}-\d$/,
    placeholder: 'XXX-XXXX-XXXXXXX-X'
  },
  'EG': {
    name: 'Egypt',
    idType: 'National ID',
    idFormat: /^\d{14}$/,
    placeholder: '14-digit national ID'
  },
  'TR': {
    name: 'Turkey',
    idType: 'TC Kimlik',
    idFormat: /^\d{11}$/,
    placeholder: '11-digit TC Kimlik number'
  },
  'IR': {
    name: 'Iran',
    idType: 'National ID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit national ID'
  },
  'PK': {
    name: 'Pakistan',
    idType: 'CNIC',
    idFormat: /^\d{5}-\d{7}-\d$/,
    placeholder: 'XXXXX-XXXXXXX-X'
  },
  'BD': {
    name: 'Bangladesh',
    idType: 'NID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit NID number'
  },
  'LK': {
    name: 'Sri Lanka',
    idType: 'NIC',
    idFormat: /^\d{9}[VX]$/,
    placeholder: '9 digits followed by V or X'
  },
  'NP': {
    name: 'Nepal',
    idType: 'Citizenship Number',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit citizenship number'
  },
  'AF': {
    name: 'Afghanistan',
    idType: 'Tazkira',
    idFormat: /^[A-Z0-9]{10}$/,
    placeholder: '10-character Tazkira number'
  },
  'IQ': {
    name: 'Iraq',
    idType: 'National ID',
    idFormat: /^\d{12}$/,
    placeholder: '12-digit national ID'
  },
  'SY': {
    name: 'Syria',
    idType: 'National ID',
    idFormat: /^\d{11}$/,
    placeholder: '11-digit national ID'
  },
  'LB': {
    name: 'Lebanon',
    idType: 'National ID',
    idFormat: /^\d{11}$/,
    placeholder: '11-digit national ID'
  },
  'JO': {
    name: 'Jordan',
    idType: 'National ID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit national ID'
  },
  'PS': {
    name: 'Palestine',
    idType: 'National ID',
    idFormat: /^\d{9}$/,
    placeholder: '9-digit national ID'
  },
  'YE': {
    name: 'Yemen',
    idType: 'National ID',
    idFormat: /^\d{9}$/,
    placeholder: '9-digit national ID'
  },
  'SO': {
    name: 'Somalia',
    idType: 'National ID',
    idFormat: /^[A-Z0-9]{9}$/,
    placeholder: '9-character national ID'
  },
  'ET': {
    name: 'Ethiopia',
    idType: 'National ID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit national ID'
  },
  'KE': {
    name: 'Kenya',
    idType: 'National ID',
    idFormat: /^\d{8}$/,
    placeholder: '8-digit national ID'
  },
  'UG': {
    name: 'Uganda',
    idType: 'National ID',
    idFormat: /^[A-Z0-9]{14}$/,
    placeholder: '14-character national ID'
  },
  'TZ': {
    name: 'Tanzania',
    idType: 'National ID',
    idFormat: /^\d{20}$/,
    placeholder: '20-digit national ID'
  },
  'RW': {
    name: 'Rwanda',
    idType: 'National ID',
    idFormat: /^\d{16}$/,
    placeholder: '16-digit national ID'
  },
  'SS': {
    name: 'South Sudan',
    idType: 'National ID',
    idFormat: /^\d{9}$/,
    placeholder: '9-digit national ID'
  },
  'SD': {
    name: 'Sudan',
    idType: 'National ID',
    idFormat: /^\d{13}$/,
    placeholder: '13-digit national ID'
  },
  'LY': {
    name: 'Libya',
    idType: 'National ID',
    idFormat: /^\d{12}$/,
    placeholder: '12-digit national ID'
  },
  'TN': {
    name: 'Tunisia',
    idType: 'National ID',
    idFormat: /^\d{8}$/,
    placeholder: '8-digit national ID'
  },
  'DZ': {
    name: 'Algeria',
    idType: 'National ID',
    idFormat: /^\d{10}$/,
    placeholder: '10-digit national ID'
  },
  'MA': {
    name: 'Morocco',
    idType: 'National ID',
    idFormat: /^[A-Z]{2}\d{6}$/,
    placeholder: '2 letters + 6 digits'
  }
};

export type CountryCode = keyof typeof COUNTRY_CONFIG;

export function getCountryConfig(countryCode: string) {
  return COUNTRY_CONFIG[countryCode as CountryCode];
}

export function validateGovernmentId(countryCode: string, id: string): boolean {
  if (!id) return false;
  const normalizedId = id.trim().toUpperCase();
  const config = getCountryConfig(countryCode);

  // If country is not configured, accept a reasonable alphanumeric ID length
  if (!config) {
    const compact = normalizedId.replace(/[^A-Z0-9]/g, '');
    return /^[A-Z0-9]{6,20}$/.test(compact);
  }

  // Strict match first
  if (config.idFormat.test(normalizedId)) return true;

  // Relaxed fallback: allow compacted alphanumeric when separators differ (e.g., 123-45-6789 vs 123456789)
  const compact = normalizedId.replace(/[^A-Z0-9]/g, '');
  return /^[A-Z0-9]{6,20}$/.test(compact);
}

export function generateUniqueId(countryCode: string, sequenceNumber: number): string {
  return `${countryCode}${sequenceNumber.toString().padStart(6, '0')}`;
}

export function getCountriesList() {
  return Object.entries(COUNTRY_CONFIG).map(([code, config]) => ({
    code,
    name: config.name,
    idType: config.idType,
    placeholder: config.placeholder
  }));
}
