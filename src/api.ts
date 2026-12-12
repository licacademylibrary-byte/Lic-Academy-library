import type {
  QuizQuestion,
  Story,
  StoryLanguage,
  StoryPage,
  StoryWithQuiz,
  StudentProfileData,
  TeacherDashboardData,
  UserAccount,
  UserRole,
} from './types';

async function request<T>(
  url: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...options, headers });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string' ? data.error : `Request failed (${res.status})`
    );
  }
  return data as T;
}

export const api = {
  getAuthStatus: () =>
    request<{ needsAdminSetup: boolean; hasEnvAdminPasscode: boolean }>('/api/auth/status'),

  setupAdmin: (payload: { username: string; fullName: string; password: string }) =>
    request<{ token: string; user: UserAccount }>('/api/auth/setup-admin', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { username: string; password: string }) =>
    request<{ token: string; user: UserAccount }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Signs this device back in to the account it remembered (web build only).
  resume: () => request<{ token: string; user: UserAccount }>('/api/auth/resume', { method: 'POST' }),
  getMe: (token: string) => request<{ user: UserAccount }>('/api/auth/me', {}, token),

  getStories: (
    filters?: { grade?: number | null; language?: StoryLanguage | null },
    token?: string | null
  ) => {
    const params = new URLSearchParams();
    if (filters?.grade) params.set('grade', String(filters.grade));
    if (filters?.language) params.set('language', filters.language);
    const qs = params.toString();
    return request<{ stories: Story[] }>(`/api/stories${qs ? `?${qs}` : ''}`, {}, token);
  },

  getStory: (id: number, token?: string | null) =>
    request<{ story: StoryWithQuiz }>(`/api/stories/${id}`, {}, token),

  getStudentProfile: (token: string) =>
    request<StudentProfileData>('/api/student/profile', {}, token),

  submitQuizProgress: (token: string, payload: { storyId: number; answers: number[] }) =>
    request<{
      quizScore: number;
      quizTotal: number;
      percentage: number;
      profile: StudentProfileData;
    }>(
      '/api/student/progress',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token
    ),

  getTeacherDashboard: (token: string) =>
    request<TeacherDashboardData>('/api/teacher/dashboard', {}, token),

  getTeacherStudentDetail: (token: string, studentId: number) =>
    request<StudentProfileData>(`/api/teacher/students/${studentId}`, {}, token),

  getAdminUsers: (token: string) =>
    request<{ users: UserAccount[] }>('/api/admin/users', {}, token),

  createAdminUser: (
    token: string,
    payload: {
      username: string;
      fullName: string;
      role: UserRole;
      grade: number | null;
      password: string;
    }
  ) =>
    request<{ user: UserAccount }>(
      '/api/admin/users',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token
    ),

  updateAdminUser: (
    token: string,
    userId: number,
    payload: {
      fullName?: string;
      grade?: number | null;
      password?: string;
      isActive?: boolean;
    }
  ) =>
    request<{ user: UserAccount }>(
      `/api/admin/users/${userId}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      token
    ),

  deleteAdminUser: (token: string, userId: number) =>
    request<{ ok: boolean }>(`/api/admin/users/${userId}`, { method: 'DELETE' }, token),

  getAttachedRosterStatus: (token: string) =>
    request<{ available: boolean; fileCount: number; label: string }>(
      '/api/admin/users/attached-roster/status',
      {},
      token
    ),

  importAttachedRoster: (token: string) =>
    request<{
      createdCount: number;
      updatedCount: number;
      totalCount: number;
      fileName: string;
      credentials: Array<{
        fullName: string;
        grade: number;
        username: string;
        password: string;
      }>;
      xlsxBase64: string;
    }>('/api/admin/users/import-attached-roster', { method: 'POST' }, token),

  bulkImportStudents: async (token: string, files: File | File[], defaultGrade: number) => {
    const formData = new FormData();
    const list = Array.isArray(files) ? files : [files];
    for (const file of list) {
      formData.append('files', file);
    }
    formData.append('defaultGrade', String(defaultGrade));

    const res = await fetch('/api/admin/users/bulk-import', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) {
      throw new Error(typeof data.error === 'string' ? data.error : `Upload failed (${res.status})`);
    }
    return data as {
      createdCount: number;
      updatedCount: number;
      totalCount: number;
      fileName: string;
      credentials: Array<{
        fullName: string;
        grade: number;
        username: string;
        password: string;
      }>;
      xlsxBase64: string;
    };
  },

  uploadStoryImage: async (
    token: string,
    storyId: number,
    target: 'cover' | number,
    file: File
  ) => {
    const formData = new FormData();
    formData.append('target', String(target));
    formData.append('image', file);

    const res = await fetch(`/api/admin/stories/${storyId}/upload-image`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok) {
      throw new Error(typeof data.error === 'string' ? data.error : `Upload failed (${res.status})`);
    }
    return data as { imageUrl: string; target: string };
  },

};
