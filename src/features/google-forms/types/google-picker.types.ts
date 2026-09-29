export interface PickedGoogleForm {
  id: string;
  name: string;
  // Miniatura gerada pelo Drive pro arquivo (nem todo form tem uma) — quando
  // ausente, o card usa a ilustração de fallback (google_form_content_icon).
  thumbnailUrl?: string;
}
