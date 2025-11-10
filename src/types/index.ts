export interface Area {
  name: string;
  description: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface BrokerInfo {
  name: string;
  phone: string;
  email: string;
  license: string;
  areas: string[];
}

