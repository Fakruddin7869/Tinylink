export interface LinkRow {
  id: string;
  code: string;
  target_url: string;
  click_count: number;
  last_clicked_at: string | null;
  created_at: string;
}
