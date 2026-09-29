// Integração com Google Forms. Escopo único `drive.file`: não-sensível, sem
// verificação/CASA do Google.
export const GOOGLE_FORMS_OAUTH_CLIENT_ID = import.meta.env
  .VITE_GOOGLE_FORMS_OAUTH_CLIENT_ID!;
export const GOOGLE_PICKER_API_KEY = import.meta.env
  .VITE_GOOGLE_PICKER_API_KEY!;

export const GOOGLE_DRIVE_FILE_SCOPE =
  "https://www.googleapis.com/auth/drive.file";

// Escopo de escrita usado só na exportação (Parte C) — criar Google Forms
// via API exige esse escopo, que o Google trata como "sensitive scope":
// precisa passar por verificação do app no OAuth consent screen do Cloud
// Console antes de funcionar em produção pra qualquer conta fora da lista
// de testadores. Nunca usado no fluxo de importação (drive.file basta lá).
export const GOOGLE_FORMS_BODY_SCOPE =
  "https://www.googleapis.com/auth/forms.body";

// Project number do Google Cloud — é o prefixo numérico do client ID, antes
// do "-" (ex: "701147608905-xxxx.apps.googleusercontent.com" → "701147608905").
// Necessário no Picker via setAppId(): sem ele, o grant de drive.file feito
// na seleção do Picker não é reconhecido por outras APIs (Forms API), o que
// faz forms.get devolver 404 mesmo pra um arquivo recém-selecionado.
export const GOOGLE_CLOUD_PROJECT_NUMBER =
  GOOGLE_FORMS_OAUTH_CLIENT_ID.split("-")[0];

export const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";
export const GAPI_SCRIPT_SRC = "https://apis.google.com/js/api.js";

// Header usado pelo backend pra receber o access_token do Google (nunca
// persistido, trafega só nessa requisição pontual).
export const GOOGLE_ACCESS_TOKEN_HEADER = "X-Google-Access-Token";
