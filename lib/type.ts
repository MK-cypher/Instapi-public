export type PriceType = {
  type: string;
  price: {monthly: {amount: number; id: string}; annual: {amount: number; id: string}};
  description: string;
  features: string[];
};

export type APIEndpoint = {
  id: string;
  title: string;
  endpoint: string;
  requests: number;
  created_at: string;
};

export type APIRequests = {
  id: string;
  user_id: string;
  endpoint: string;
  api_id: string;
  status: number;
  message: string;
  method: string;
  ip: string;
  user_agent: string;
  created_at: string;
};

export type ApiDbData = {
  id: string;
  title: string;
  description: string;
  endpoint: string;
  requests: number;
  is_active: true;
  created_at: string;
  updated_at: string;
  data: any;
  token: string;
  apiRequests: APIRequests[];
  monthlyRequests: number;
  dailyRequests: number;
};
