export const OJS_URL = (process.env.NEXT_PUBLIC_OJS_URL ?? "").replace(/\/+$/, "");
export const OJS_JOURNAL_PATH = (process.env.NEXT_PUBLIC_OJS_JOURNAL_PATH ?? "crossfield").replace(
  /^\/+|\/+$/g,
  ""
);

export type OjsStatus = {
  configured: boolean;
  apiConfigured: boolean;
  reachable: boolean;
  status: "connected" | "web_reachable_api_key_missing" | "unreachable" | "not_configured";
  ojsUrl: string | null;
  journalPath: string | null;
  editorialUrl: string | null;
  submitUrl: string | null;
  loginUrl: string | null;
  registerUrl: string | null;
  currentIssueUrl: string | null;
  error?: string;
};

export type OjsSyncResult = {
  issuesSynced: number;
  articlesSynced: number;
  errors: string[];
  syncedAt: string;
};

/**
 * Derive direct OJS portal links from NEXT_PUBLIC_OJS_URL and NEXT_PUBLIC_OJS_JOURNAL_PATH.
 */
export function getEnvOjsLinks(): Pick<
  OjsStatus,
  "ojsUrl" | "journalPath" | "editorialUrl" | "submitUrl" | "loginUrl" | "registerUrl" | "currentIssueUrl"
> {
  if (!OJS_URL) {
    return {
      ojsUrl: null,
      journalPath: OJS_JOURNAL_PATH || null,
      editorialUrl: null,
      submitUrl: null,
      loginUrl: null,
      registerUrl: null,
      currentIssueUrl: null,
    };
  }
  const base = OJS_JOURNAL_PATH ? `${OJS_URL}/index.php/${OJS_JOURNAL_PATH}` : OJS_URL;
  return {
    ojsUrl: OJS_URL,
    journalPath: OJS_JOURNAL_PATH,
    editorialUrl: `${base}/submissions`,
    submitUrl: `${base}/submission/wizard`,
    loginUrl: `${base}/login`,
    registerUrl: `${base}/user/register`,
    currentIssueUrl: `${base}/issue/current`,
  };
}

export async function fetchOjsStatus(apiUrl = process.env.NEXT_PUBLIC_API_URL ?? ""): Promise<OjsStatus> {
  const fallback = getEnvOjsLinks();
  if (!apiUrl) {
    return {
      ...fallback,
      configured: Boolean(fallback.ojsUrl),
      apiConfigured: false,
      reachable: false,
      status: fallback.ojsUrl ? "web_reachable_api_key_missing" : "not_configured",
    };
  }
  try {
    const res = await fetch(`${apiUrl}/api/ojs/status`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: OjsStatus = await res.json();
    if (!data.configured && fallback.ojsUrl) {
      return {
        ...data,
        ...fallback,
        configured: true,
        status: "web_reachable_api_key_missing",
      };
    }
    return data;
  } catch (err) {
    return {
      ...fallback,
      configured: Boolean(fallback.ojsUrl),
      apiConfigured: false,
      reachable: false,
      status: fallback.ojsUrl ? "unreachable" : "not_configured",
      error: err instanceof Error ? err.message : "Could not reach backend",
    };
  }
}
