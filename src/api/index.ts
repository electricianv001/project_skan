import axios from 'axios';

const BASE_URL = 'https://gateway.scan-interfax.ru/api/v1';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenExpire');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface LoginResponse {
  accessToken: string;
  expire: string;
}

export interface AccountInfo {
  eventFiltersInfo: {
    usedCompanyCount: number;
    companyLimit: number;
  };
}

export interface HistogramData {
  date: string;
  value: number;
}

export interface HistogramsResponse {
  data: Array<{
    histogramType: string;
    data: HistogramData[];
  }>;
}

export interface SearchResponse {
  items: Array<{ encodedId: string; influence: number; similarCount: number }>;
  mappings: Array<{ inn: string; entityIds: number[] }>;
}

export interface DocumentItem {
  id: string;
  schemaVersion: string;
  title: { text: string; markup: string };
  url: string;
  source: { id: number; name: string; categoryId: number; levelId: number };
  content: { markup: string };
  issueDate: string;
  attributes: {
    isTechNews: boolean;
    isAnnouncement: boolean;
    isDigest: boolean;
    influence: number;
    wordCount: number;
    coverage: { value: number; state: string };
  };
}

export interface DocumentsResponse {
  items: Array<{
    ok?: DocumentItem;
    fail?: { id: string; errorMessage: string };
  }>;
}

export const login = (login: string, password: string): Promise<LoginResponse> =>
  api.post<LoginResponse>('/account/login', { login, password }).then((r) => r.data);

export const getAccountInfo = (): Promise<AccountInfo> =>
  api.get<AccountInfo>('/account/info').then((r) => r.data);

export interface SearchParams {
  inn: string;
  tonality: string;
  limit: number;
  startDate: string;
  endDate: string;
  onlyMainRole: boolean;
  onlyWithRiskFactors: boolean;
  withInfluenceIndex: boolean;
  withMarkup: boolean;
  includeTechNews: boolean;
  includeAnnouncements: boolean;
  includeDigests: boolean;
}

export const getHistograms = (params: SearchParams): Promise<HistogramsResponse> =>
  api
    .post<HistogramsResponse>('/objectsearch/histograms', {
      issueDateInterval: { startDate: params.startDate, endDate: params.endDate },
      searchContext: {
        targetSearchEntitiesContext: {
          targetSearchEntities: [
            {
              type: 'company',
              sparkId: null,
              entityId: null,
              inn: params.inn,
              maxFullness: params.withInfluenceIndex,
              inBusinessNews: params.withMarkup,
            },
          ],
          onlyMainRole: params.onlyMainRole,
          tonality: params.tonality,
          onlyWithRiskFactors: params.onlyWithRiskFactors,
          riskFactors: { and: [], or: [], not: [] },
          themes: { and: [], or: [], not: [] },
        },
        themesFilter: { and: [], or: [], not: [] },
      },
      attributeFilters: {
        excludeTechNews: !params.includeTechNews,
        excludeAnnouncements: !params.includeAnnouncements,
        excludeDigests: !params.includeDigests,
      },
      similarMode: 'duplicates',
      limit: params.limit,
      sortType: 'sourceInfluence',
      sortDirectionType: 'desc',
      intervalType: 'month',
      histogramTypes: ['totalDocuments', 'riskFactors'],
    })
    .then((r) => r.data);

export const searchDocuments = (params: SearchParams): Promise<SearchResponse> =>
  api
    .post<SearchResponse>('/objectsearch', {
      issueDateInterval: { startDate: params.startDate, endDate: params.endDate },
      searchContext: {
        targetSearchEntitiesContext: {
          targetSearchEntities: [
            {
              type: 'company',
              sparkId: null,
              entityId: null,
              inn: params.inn,
              maxFullness: params.withInfluenceIndex,
              inBusinessNews: params.withMarkup,
            },
          ],
          onlyMainRole: params.onlyMainRole,
          tonality: params.tonality,
          onlyWithRiskFactors: params.onlyWithRiskFactors,
          riskFactors: { and: [], or: [], not: [] },
          themes: { and: [], or: [], not: [] },
        },
        themesFilter: { and: [], or: [], not: [] },
      },
      attributeFilters: {
        excludeTechNews: !params.includeTechNews,
        excludeAnnouncements: !params.includeAnnouncements,
        excludeDigests: !params.includeDigests,
      },
      similarMode: 'duplicates',
      limit: params.limit,
      sortType: 'sourceInfluence',
      sortDirectionType: 'desc',
    })
    .then((r) => r.data);

export const getDocuments = (ids: string[]): Promise<DocumentsResponse> =>
  api.post<DocumentsResponse>('/documents', { ids }).then((r) => r.data);
