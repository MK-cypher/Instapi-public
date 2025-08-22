import Api from "@/components/icons/Api";
import {ChartLine, CreditCard, Settings} from "lucide-react";

export const prices = [
  {
    type: "FREE",
    price: {
      monthly: {
        amount: 0,
        id: "",
      },
      annual: {
        amount: 0,
        id: "",
      },
    },
    description: "Perfect for getting started",
    features: ["Up to 3 APIs", "1,000 requests/month", "Basic Filtering", "Community support"],
  },
  {
    type: "PRO",
    price: {
      monthly: {
        amount: 10,
        // id: "price_1RtQVwEmsbzQC5iENtzBlPnx",
        id: "price_1Rud3dEmsbzQC5iE7dekDcbe",
      },
      annual: {
        amount: 100,
        // id: "price_1RtQWIEmsbzQC5iECGsksr3O",
        id: "price_1Rud3aEmsbzQC5iE3ngp5YsC",
      },
    },
    description: "For serious projects",
    features: [
      "Unlimited APIs",
      "Unlimited requests/month",
      "Advanced Filtering",
      "Custom endpoint URL",
      "Priority support",
      "Analytics dashboard",
    ],
  },
];

export const navLinks = [
  {id: "1", url: "#steps", title: "How to use"},
  {id: "2", url: "#use-cases", title: "Use Cases"},
  {id: "3", url: "#pricing", title: "Pricing"},
];

export const sidebar = [
  {href: "/dashboard", link: "APIs", icon: Api},
  {href: "/dashboard/analytics", link: "Analytics", icon: ChartLine},
  {href: "/dashboard/billing", link: "Billing", icon: CreditCard},
  {href: "/dashboard/settings", link: "Settings", icon: Settings},
];

export const apis = [
  {id: "1", title: "untitled", endpoint: "/test/v1", requests: 200, created_at: "2025-07-30 16:35:29.214569+00"},
  {id: "2", title: "untitled", endpoint: "/test/v2", requests: 300, created_at: "2025-08-04 16:35:29.214569+00"},
  {id: "3", title: "untitled", endpoint: "/test/v3", requests: 10, created_at: "2025-08-03 16:35:29.214569+00"},
  {id: "4", title: "untitled", endpoint: "/test/v4", requests: 1029, created_at: "2025-08-02 16:35:29.214569+00"},
  {id: "5", title: "untitled", endpoint: "/test/v5", requests: 22000, created_at: "2025-08-01 16:35:29.214569+00"},
  {id: "6", title: "untitled", endpoint: "/test/v6", requests: 200, created_at: "2025-08-05 16:35:29.214569+00"},
];
