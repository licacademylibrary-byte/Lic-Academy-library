import { SCHOOL_GRADES, gradeLabel } from '../grades';
import {
  BookPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  FileSpreadsheet,
  HelpCircle,
  ImagePlus,
  KeyRound,
  Loader2,
  Paintbrush,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { api } from '../api';
import type {
  QuizQuestion,
  Story,
  StoryLanguage,
  StoryPage,
  UserAccount,
  UserRole,
} from '../types';

interface AdminPanelViewProps {
  token: string;
  currentUserId: number;
  /** Grade-scoped admin: the grades they manage (null = every grade). */
  managed?: number[] | null;
  stories: Story[];
  onStoriesChanged: () => void;
}

type AdminTab = 'users' | 'illustrations';

const MOTIFS = [
  'book',
  'sparrow',
  'garden',
  'palette',
  'compass',
  'cedar',
  'lantern',
  'bridge',
  'stars',
  'architecture',
];

export function AdminPanelView({
  token,
  currentUserId,
  managed = null,
  stories,
  onStoriesChanged,
}: AdminPanelViewProps) {
  const GRADES = managed ? SCHOOL_GRADES.filter((g) => managed.includes(g)) : SCHOOL_GRADES;
  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Users State
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [newUser, setNewUser] = useState<{
    fullName: string;
    username: string;
    role: UserRole;
    grade: number;
    password: string;
  }>({
    fullName: '',
    username: '',
    role: 'student',
    grade: GRADES.includes(1) ? 1 : GRADES[0],
    password: '',
  });
  const [passwordModalUser, setPasswordModalUser] = useState<UserAccount | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<number | null>(null);

  // Bulk Roster Import State
  const [rosterFiles, setRosterFiles] = useState<File[]>([]);
  const [rosterDefaultGrade, setRosterDefaultGrade] = useState<number>(GRADES.includes(1) ? 1 : GRADES[0]);
  const [importingRoster, setImportingRoster] = useState(false);
  const [attachedRoster, setAttachedRoster] = useState<{
    available: boolean;
    fileCount: number;
    label: string;
  } | null>(null);
  const [userSearch, setUserSearch] = useState('');
  const [userGradeFilter, setUserGradeFilter] = useState<number | 'all'>('all');
  const [userPage, setUserPage] = useState(1);
  const [importResult, setImportResult] = useState<{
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
  } | null>(null);

  useEffect(() => {
    loadUsers();
    api
      .getAttachedRosterStatus(token)
      .then((res) => setAttachedRoster(res))
      .catch(() => setAttachedRoster(null));
  }, [token]);

  useEffect(() => {
    setUserPage(1);
  }, [userSearch, userGradeFilter]);

  async function loadUsers() {
    setUsersLoading(true);
    try {
      const res = await api.getAdminUsers(token);
      setUsers(res.users);
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to load users',
      });
    } finally {
      setUsersLoading(false);
    }
  }

  async function handleCreateUser(e: FormEvent) {
    e.preventDefault();
    setBanner(null);
    try {
      await api.createAdminUser(token, {
        username: newUser.username,
        fullName: newUser.fullName,
        role: newUser.role,
        grade: newUser.role === 'student' ? newUser.grade : null,
        password: newUser.password,
      });
      setNewUser({ fullName: '', username: '', role: 'student', grade: GRADES.includes(1) ? 1 : GRADES[0], password: '' });
      setBanner({ type: 'ok', text: 'Account created and ready for sign-in.' });
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to create user',
      });
    }
  }

  async function handleResetPassword(e: FormEvent) {
    e.preventDefault();
    if (!passwordModalUser) return;
    setBanner(null);
    try {
      await api.updateAdminUser(token, passwordModalUser.id, {
        password: resetPasswordValue,
      });
      setBanner({
        type: 'ok',
        text: `Password updated for @${passwordModalUser.username}.`,
      });
      setPasswordModalUser(null);
      setResetPasswordValue('');
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update password',
      });
    }
  }

  async function handleToggleActive(u: UserAccount) {
    setBanner(null);
    try {
      await api.updateAdminUser(token, u.id, { isActive: !u.isActive });
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update account status',
      });
    }
  }

  async function handleDeleteUser(userId: number) {
    setBanner(null);
    try {
      await api.deleteAdminUser(token, userId);
      setConfirmDeleteUserId(null);
      setBanner({ type: 'ok', text: 'User account removed.' });
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to delete user',
      });
    }
  }

  function downloadExcelFromBase64(base64: string, fileName: string) {
    const byteChars = atob(base64);
    const byteNums = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      byteNums[i] = byteChars.charCodeAt(i);
    }
    const blob = new Blob([new Uint8Array(byteNums)], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function handleBulkImport(e: FormEvent) {
    e.preventDefault();
    if (rosterFiles.length === 0) return;
    setBanner(null);
    setImportingRoster(true);
    try {
      const res = await api.bulkImportStudents(token, rosterFiles, rosterDefaultGrade);
      setImportResult(res);
      setRosterFiles([]);
      setBanner({
        type: 'ok',
        text: `Processed ${res.totalCount} students (${res.createdCount} created, ${res.updatedCount} passwords refreshed) and downloaded Excel credentials.`,
      });
      downloadExcelFromBase64(res.xlsxBase64, res.fileName);
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to import student file',
      });
    } finally {
      setImportingRoster(false);
    }
  }

  async function handleImportAttachedRoster() {
    setBanner(null);
    setImportingRoster(true);
    try {
      const res = await api.importAttachedRoster(token);
      setImportResult(res);
      setBanner({
        type: 'ok',
        text: `Processed ${res.totalCount} students (${res.createdCount} created, ${res.updatedCount} passwords refreshed) and downloaded Excel credentials.`,
      });
      downloadExcelFromBase64(res.xlsxBase64, res.fileName);
      await loadUsers();
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to process attached school PDF',
      });
    } finally {
      setImportingRoster(false);
    }
  }

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (userGradeFilter !== 'all' && u.grade !== userGradeFilter) return false;
      if (
        q &&
        !u.fullName.toLowerCase().includes(q) &&
        !u.username.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [users, userSearch, userGradeFilter]);

  const USERS_PAGE_SIZE = 25;
  const totalUserPages = Math.max(1, Math.ceil(filteredUsers.length / USERS_PAGE_SIZE));
  const safeUserPage = Math.min(userPage, totalUserPages);
  const paginatedUsers = useMemo(() => {
    const start = (safeUserPage - 1) * USERS_PAGE_SIZE;
    return filteredUsers.slice(start, start + USERS_PAGE_SIZE);
  }, [filteredUsers, safeUserPage]);


  // View-only staff accounts see everything here but get no editing controls.
  const readOnly = Boolean((globalThis as { __licReadOnly?: boolean }).__licReadOnly);

  return (
    <div className="mx-auto max-w-7xl 2xl:max-w-[1600px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + Segmented Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8B1E24]">School Administration</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Academy Management Console
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {readOnly ? 'View only: you can look at the accounts but not change them.' : 'Manage student and teacher accounts.'}
            </p>
          </div>

          <div role="tablist" className="grid w-full grid-cols-1 gap-1 sm:inline-flex sm:w-auto items-center rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`inline-flex min-w-0 flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-3.5 py-2 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>User Accounts</span>
            </button>
          </div>
        </div>

        {banner && (
          <div
            role="status"
            className={`mt-5 flex items-center justify-between rounded-lg border px-4 py-2.5 text-xs font-medium ${
              banner.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-800'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {banner.text}
            </span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              aria-label="Dismiss notification"
              className="p-1 hover:opacity-70"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* TAB 1: USER ACCOUNTS */}
      {activeTab === 'users' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {!readOnly && <div className="space-y-6 lg:col-span-4">
            {/* Bulk Import Students (Excel / PDF) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-[#137347]" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Bulk Import Roster (Excel / PDF)
                </h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Upload an Excel (<span className="font-mono">.xlsx</span>), CSV, or PDF file
                listing student names. A unique username and password will be created for each
                child and downloaded as an Excel spreadsheet.
              </p>

              {attachedRoster?.available && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Uploaded School Rosters Detected
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-900">
                    {attachedRoster.label}
                  </p>
                  <button
                    type="button"
                    disabled={importingRoster}
                    onClick={handleImportAttachedRoster}
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#73171C] disabled:opacity-50 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {importingRoster
                        ? 'Processing Grades 1–9...'
                        : 'Generate 207 Logins & Download Excel'}
                    </span>
                  </button>
                </div>
              )}

              <form onSubmit={handleBulkImport} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Roster File(s) (.xlsx, .csv, or .pdf)
                  </label>
                  <input
                    type="file"
                    multiple
                    accept=".xlsx,.xls,.csv,.pdf"
                    required
                    onChange={(e) => setRosterFiles(Array.from(e.target.files ?? []))}
                    className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#8B1E24]"
                  />
                  {rosterFiles.length > 1 && (
                    <p className="mt-1 text-[11px] text-slate-500">
                      {rosterFiles.length} files selected
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Default Grade (if file omits grade column)
                  </label>
                  <select
                    value={rosterDefaultGrade}
                    onChange={(e) => setRosterDefaultGrade(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {gradeLabel(g)}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={rosterFiles.length === 0 || importingRoster}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#137347] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0f5e3a] disabled:opacity-50 transition-colors"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {importingRoster ? 'Generating Accounts...' : 'Generate Accounts & Excel'}
                  </span>
                </button>
              </form>

              {importResult && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#137347] tabular-nums">
                      {importResult.totalCount} student logins ready
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        downloadExcelFromBase64(importResult.xlsxBase64, importResult.fileName)
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs font-semibold text-[#137347] border border-emerald-200 hover:bg-emerald-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download .xlsx</span>
                    </button>
                  </div>

                  <div className="mt-3 max-h-48 overflow-y-auto rounded-lg border border-emerald-200/80 bg-white">
                    <table className="w-full text-left text-[11px]">
                      <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                        <tr>
                          <th className="px-2.5 py-1.5">Name</th>
                          <th className="px-2 py-1.5">Username</th>
                          <th className="px-2.5 py-1.5">Password</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {importResult.credentials.map((cred, idx) => (
                          <tr key={idx}>
                            <td className="px-2.5 py-1.5 font-sans text-slate-800">
                              {cred.fullName} (G{cred.grade})
                            </td>
                            <td className="px-2 py-1.5 text-slate-700">{cred.username}</td>
                            <td className="px-2.5 py-1.5 font-semibold text-slate-900">
                              {cred.password}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>

            {/* Single Account Creation */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-[#8B1E24]" />
                <h2 className="font-display text-lg font-bold text-slate-900">Create Single Account</h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Assign a username and password for an individual student, teacher, or admin.
              </p>

              <form onSubmit={handleCreateUser} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newUser.fullName}
                    onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
                    placeholder="e.g. Layla Mansour"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Username</label>
                  <input
                    type="text"
                    required
                    value={newUser.username}
                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                    placeholder="e.g. layla.g4"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Role</label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
                    >
                      <option value="student">Student</option>
                      {!managed && <option value="teacher">Teacher</option>}
                      {!managed && <option value="admin">Admin</option>}
                    </select>
                  </div>

                  {newUser.role === 'student' && (
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">Grade</label>
                      <select
                        value={newUser.grade}
                        onChange={(e) => setNewUser({ ...newUser, grade: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
                      >
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {gradeLabel(g)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Initial Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    placeholder="Min 4 characters"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#8B1E24] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#73171C] transition-colors"
                >
                  Create User Account
                </button>
              </form>
            </section>
          </div>}

          <section className={`rounded-2xl border border-slate-200 bg-white self-start ${readOnly ? 'lg:col-span-12' : 'lg:col-span-8'}`}>
            <div className="flex flex-col gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Academy Accounts ({filteredUsers.length} of {users.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Set or reset student passwords, activate accounts, or manage faculty access.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search name or username..."
                    aria-label="Search accounts"
                    className="w-44 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-2.5 py-1.5 text-xs text-slate-900 focus:border-[#8B1E24] focus:bg-white focus:outline-none"
                  />
                </div>
                <select
                  value={userGradeFilter}
                  onChange={(e) =>
                    setUserGradeFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  aria-label="Filter accounts by grade"
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option value="all">All Grades</option>
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {gradeLabel(g)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {usersLoading ? (
              <div className="p-8 text-center text-sm text-slate-500">Loading accounts...</div>
            ) : (
              <>
                <div className="rtable-wrap overflow-x-auto">
                  <table className="rtable w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-6 py-3">User</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Credentials</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {paginatedUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/70">
                          <td className="rt-full px-6 py-3">
                            <p className="font-semibold text-slate-900">{u.fullName}</p>
                            <p className="font-mono text-[11px] text-slate-500">@{u.username}</p>
                          </td>
                          <td data-label="Role" className="px-4 py-3 text-xs text-slate-700 capitalize">
                            {u.role}
                            {u.grade !== null && u.grade !== undefined ? ` · ${u.grade < 0 ? gradeLabel(u.grade) : `G${u.grade}`}` : ''}
                          </td>
                          <td data-label="Credentials" className="px-4 py-3 text-xs">
                            {u.hasPassword ? (
                              <span className="font-medium text-[#137347]">Password set</span>
                            ) : (
                              <span className="font-medium text-amber-700">Needs password</span>
                            )}
                          </td>
                          <td data-label="Status" className="px-4 py-3 text-xs">
                            <button
                              type="button"
                              disabled={readOnly || u.id === currentUserId}
                              onClick={() => handleToggleActive(u)}
                              className={`font-semibold ${
                                u.isActive ? 'text-slate-800' : 'text-slate-400 line-through'
                              } disabled:opacity-60`}
                            >
                              {u.isActive ? 'Active' : 'Disabled'}
                            </button>
                          </td>
                          <td className="rt-actions px-6 py-3 text-right">
                            {!readOnly && <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setPasswordModalUser(u);
                                  setResetPasswordValue('');
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                              >
                                <KeyRound className="h-3 w-3" />
                                <span>Set Password</span>
                              </button>

                              {u.id !== currentUserId &&
                                (confirmDeleteUserId === u.id ? (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(u.id)}
                                    className="rounded-md bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                                  >
                                    Confirm
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteUserId(u.id)}
                                    aria-label={`Delete ${u.username}`}
                                    className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                ))}
                            </div>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {totalUserPages > 1 && (
                  <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3.5">
                    <button
                      type="button"
                      disabled={safeUserPage <= 1}
                      onClick={() => setUserPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Previous</span>
                    </button>
                    <span className="font-mono text-xs text-slate-600 tabular-nums">
                      Page {safeUserPage} of {totalUserPages}
                    </span>
                    <button
                      type="button"
                      disabled={safeUserPage >= totalUserPages}
                      onClick={() => setUserPage((p) => Math.min(totalUserPages, p + 1))}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      )}


      {/* Password Reset Modal */}
      {passwordModalUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="font-display text-lg font-bold text-slate-900">Set Account Password</h3>
            <p className="mt-1 text-xs text-slate-600">
              {passwordModalUser.fullName} (@{passwordModalUser.username})
            </p>

            <form onSubmit={handleResetPassword} className="mt-4 space-y-4">
              <input
                type="password"
                required
                minLength={4}
                value={resetPasswordValue}
                onChange={(e) => setResetPasswordValue(e.target.value)}
                placeholder="Enter new password (min 4 chars)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalUser(null)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-white hover:bg-[#73171C]"
                >
                  Save Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
