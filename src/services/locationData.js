export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'IN', name: 'India' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' },
  { code: 'BR', name: 'Brazil' },
  { code: 'MX', name: 'Mexico' },
  { code: 'IT', name: 'Italy' },
  { code: 'ES', name: 'Spain' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'SE', name: 'Sweden' },
  { code: 'NO', name: 'Norway' },
  { code: 'SG', name: 'Singapore' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'AE', name: 'UAE' },
  { code: 'CN', name: 'China' },
];

export const STATES_BY_COUNTRY = {
  US: [
    'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
    'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
    'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
    'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada',
    'New Hampshire','New Jersey','New Mexico','New York','North Carolina',
    'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island',
    'South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont',
    'Virginia','Washington','West Virginia','Wisconsin','Wyoming'
  ],
  CA: [
    'Alberta','British Columbia','Manitoba','New Brunswick',
    'Newfoundland and Labrador','Northwest Territories','Nova Scotia','Nunavut',
    'Ontario','Prince Edward Island','Quebec','Saskatchewan','Yukon'
  ],
  AU: [
    'Australian Capital Territory','New South Wales','Northern Territory',
    'Queensland','South Australia','Tasmania','Victoria','Western Australia'
  ],
  IN: [
    'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa',
    'Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala',
    'Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland',
    'Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura',
    'Uttar Pradesh','Uttarakhand','West Bengal','Delhi'
  ],
  DE: ['Bavaria','Berlin','Brandenburg','Bremen','Hamburg','Hesse','Lower Saxony',
    'Mecklenburg-Vorpommern','North Rhine-Westphalia','Rhineland-Palatinate',
    'Saarland','Saxony','Saxony-Anhalt','Schleswig-Holstein','Thuringia'],
  GB: ['England','Scotland','Wales','Northern Ireland'],
  FR: ['Auvergne-Rhône-Alpes','Bourgogne-Franche-Comté','Bretagne','Centre-Val de Loire',
    'Corse','Grand Est','Hauts-de-France','Île-de-France','Normandie',
    'Nouvelle-Aquitaine','Occitanie','Pays de la Loire',"Provence-Alpes-Côte d'Azur"],
  JP: ['Tokyo','Osaka','Kyoto','Hokkaido','Aichi','Fukuoka','Kanagawa','Saitama','Chiba','Hyogo'],
  BR: ['Acre','Alagoas','Amapá','Amazonas','Bahia','Ceará','Distrito Federal',
    'Espírito Santo','Goiás','Maranhão','Mato Grosso','Mato Grosso do Sul',
    'Minas Gerais','Pará','Paraíba','Paraná','Pernambuco','Piauí',
    'Rio de Janeiro','Rio Grande do Norte','Rio Grande do Sul','Rondônia',
    'Roraima','Santa Catarina','São Paulo','Sergipe','Tocantins'],
};

export const getCapitalCity = (countryCode, state) => {
  const capitals = {
    US: { default: 'Washington', California: 'Sacramento', 'New York': 'Albany',
          Texas: 'Austin', Florida: 'Tallahassee', Illinois: 'Springfield' },
    GB: { default: 'London', Scotland: 'Edinburgh', Wales: 'Cardiff', 'Northern Ireland': 'Belfast' },
    CA: { default: 'Ottawa', Ontario: 'Toronto', Quebec: 'Quebec City', 'British Columbia': 'Victoria' },
    AU: { default: 'Canberra', 'New South Wales': 'Sydney', Victoria: 'Melbourne', Queensland: 'Brisbane' },
    IN: { default: 'New Delhi', Maharashtra: 'Mumbai', Karnataka: 'Bangalore', 'Tamil Nadu': 'Chennai' },
    DE: { default: 'Berlin', Bavaria: 'Munich', Hamburg: 'Hamburg' },
    FR: { default: 'Paris' },
    JP: { default: 'Tokyo' },
    BR: { default: 'Brasília', 'São Paulo': 'São Paulo', 'Rio de Janeiro': 'Rio de Janeiro' },
    MX: { default: 'Mexico City' },
    IT: { default: 'Rome' },
    ES: { default: 'Madrid' },
    NL: { default: 'Amsterdam' },
    SE: { default: 'Stockholm' },
    NO: { default: 'Oslo' },
    SG: { default: 'Singapore' },
    NZ: { default: 'Wellington' },
    ZA: { default: 'Cape Town' },
    AE: { default: 'Dubai' },
    CN: { default: 'Beijing' },
  };
  const countryCapitals = capitals[countryCode] || {};
  return (state && countryCapitals[state]) || countryCapitals.default || null;
};
