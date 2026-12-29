export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      content: {
        Row: {
          id: number
          image_paths: string[]
          name: string
          text_en: string
          text_sv: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          image_paths?: string[]
          name: string
          text_en?: string
          text_sv?: string
        }
        Update: {
          id?: never
          image_paths?: string[]
          name?: string
          text_en?: string
          text_sv?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: Database["public"]["Enums"]["product_category"] | null
          created_at: string
          depth: number | null
          depth_note_en: string | null
          depth_note_sv: string | null
          from_description_en: string | null
          from_description_sv: string | null
          height: number | null
          height_note_en: string | null
          height_note_sv: string | null
          id: number
          image_count: number
          image_paths: string[]
          is_active: boolean
          length: number | null
          length_note_en: string | null
          length_note_sv: string | null
          modified_at: string
          name: string
          price: number
          status: Database["public"]["Enums"]["product_status"]
          to_description_en: string | null
          to_description_sv: string | null
          width: number | null
          width_note_en: string | null
          width_note_sv: string | null
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["product_category"] | null
          created_at?: string
          depth?: number | null
          depth_note_en?: string | null
          depth_note_sv?: string | null
          from_description_en?: string | null
          from_description_sv?: string | null
          height?: number | null
          height_note_en?: string | null
          height_note_sv?: string | null
          id?: never
          image_count?: never
          image_paths?: string[]
          is_active?: never
          length?: number | null
          length_note_en?: string | null
          length_note_sv?: string | null
          modified_at?: string
          name: string
          price: number
          status?: Database["public"]["Enums"]["product_status"]
          to_description_en?: string | null
          to_description_sv?: string | null
          width?: number | null
          width_note_en?: string | null
          width_note_sv?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["product_category"] | null
          created_at?: string
          depth?: number | null
          depth_note_en?: string | null
          depth_note_sv?: string | null
          from_description_en?: string | null
          from_description_sv?: string | null
          height?: number | null
          height_note_en?: string | null
          height_note_sv?: string | null
          id?: never
          image_count?: never
          image_paths?: string[]
          is_active?: never
          length?: number | null
          length_note_en?: string | null
          length_note_sv?: string | null
          modified_at?: string
          name?: string
          price?: number
          status?: Database["public"]["Enums"]["product_status"]
          to_description_en?: string | null
          to_description_sv?: string | null
          width?: number | null
          width_note_en?: string | null
          width_note_sv?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      language: "sv" | "en"
      product_category: "bag" | "accessory" | "decor"
      product_status: "draft" | "published" | "sold" | "discontinued"
      theme:
        | "azure"
        | "blue"
        | "cyan"
        | "spring-green"
        | "green"
        | "chartreuse"
        | "yellow"
        | "orange"
        | "red"
        | "rose"
        | "magenta"
        | "violet"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      language: ["sv", "en"],
      product_category: ["bag", "accessory", "decor"],
      product_status: ["draft", "published", "sold", "discontinued"],
      theme: [
        "azure",
        "blue",
        "cyan",
        "spring-green",
        "green",
        "chartreuse",
        "yellow",
        "orange",
        "red",
        "rose",
        "magenta",
        "violet",
      ],
    },
  },
} as const
