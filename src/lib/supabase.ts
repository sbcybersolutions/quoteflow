import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

// Address type for structured address data
export type Address = {
  street?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
} | null;

// Client-side Supabase client (for components)
export const createClient = () => {
  return createClientComponentClient<Database>();
};

// Database type definitions (properly typed)
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          business_name: string | null;
          legal_name: string | null;
          address: Address;
          phone: string | null;
          default_currency: string;
          timezone: string;
          subscription_tier: string;
          stripe_customer_id: string | null;
          onboarding_completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          business_name?: string | null;
          legal_name?: string | null;
          address?: Address;
          phone?: string | null;
          default_currency?: string;
          timezone?: string;
          subscription_tier?: string;
          stripe_customer_id?: string | null;
          onboarding_completed?: boolean;
        };
        Update: {
          business_name?: string | null;
          legal_name?: string | null;
          address?: Address;
          phone?: string | null;
          default_currency?: string;
          timezone?: string;
          subscription_tier?: string;
          stripe_customer_id?: string | null;
          onboarding_completed?: boolean;
        };
      };
      clients: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          email: string | null;
          company: string | null;
          address: Address;
          contact_person: string | null;
          phone: string | null;
          default_payment_terms: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          email?: string | null;
          company?: string | null;
          address?: Address;
          contact_person?: string | null;
          phone?: string | null;
          default_payment_terms?: string;
          notes?: string | null;
        };
        Update: {
          name?: string;
          email?: string | null;
          company?: string | null;
          address?: Address;
          contact_person?: string | null;
          phone?: string | null;
          default_payment_terms?: string;
          notes?: string | null;
        };
      };
      quotes: {
        Row: {
          id: string;
          user_id: string;
          client_id: string;
          quote_number: string;
          title: string;
          description: string | null;
          status: "draft" | "sent" | "approved" | "rejected" | "expired";
          subtotal: number;
          tax_rate: number;
          tax_amount: number;
          discount_amount: number;
          total: number;
          currency: string;
          valid_until: string | null;
          terms_and_conditions: string | null;
          notes: string | null;
          created_at: string;
          sent_at: string | null;
          approved_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          client_id: string;
          title: string;
          quote_number?: string;
          description?: string | null;
          status?: "draft" | "sent" | "approved" | "rejected" | "expired";
          subtotal?: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total?: number;
          currency?: string;
          valid_until?: string | null;
          terms_and_conditions?: string | null;
          notes?: string | null;
        };
        Update: {
          client_id?: string;
          title?: string;
          description?: string | null;
          status?: "draft" | "sent" | "approved" | "rejected" | "expired";
          subtotal?: number;
          tax_rate?: number;
          tax_amount?: number;
          discount_amount?: number;
          total?: number;
          currency?: string;
          valid_until?: string | null;
          terms_and_conditions?: string | null;
          notes?: string | null;
        };
      };
      quote_line_items: {
        Row: {
          id: string;
          quote_id: string;
          item_type: "service" | "product" | "package";
          name: string;
          description: string | null;
          quantity: number;
          unit_price: number;
          line_total: number;
          cost_basis: number;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          quote_id: string;
          name: string;
          item_type?: "service" | "product" | "package";
          description?: string | null;
          quantity?: number;
          unit_price: number;
          line_total: number;
          cost_basis?: number;
          sort_order?: number;
        };
        Update: {
          item_type?: "service" | "product" | "package";
          name?: string;
          description?: string | null;
          quantity?: number;
          unit_price?: number;
          line_total?: number;
          cost_basis?: number;
          sort_order?: number;
        };
      };
    };
  };
};
