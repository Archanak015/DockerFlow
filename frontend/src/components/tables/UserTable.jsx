import { ArrowUpDown, Pencil, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatTimestamp } from '../../utils/formatters';

const ROLE_TONES = {
  admin: 'info',
  engineer: 'success',
  viewer: 'neutral',
};

export default function UserTable({ users, sortBy, sortDir, onSort, onEdit, onDelete }) {
  const renderSortHeader = (field, label) => (
    <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide">
      <button
        type="button"
        onClick={() => onSort(field)}
        className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        aria-label={`Sort by ${label} (${sortBy === field ? sortDir : 'ascending'})`}
      >
        {label}
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    </th>
  );

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50/80 dark:bg-slate-900/60">
          <tr>
            {renderSortHeader('name', 'Name')}
            {renderSortHeader('email', 'Email')}
            {renderSortHeader('role', 'Role')}
            {renderSortHeader('createdAt', 'Created')}
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/70 bg-white dark:divide-slate-800/70 dark:bg-slate-900/40">
          {users.map((user) => (
            <tr
              key={user.id}
              className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
            >
              <td className="whitespace-nowrap px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
                    {user.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {user.name}
                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-sm text-slate-600 dark:text-slate-300">
                {user.email}
              </td>
              <td className="whitespace-nowrap px-4 py-3.5">
                <Badge tone={ROLE_TONES[user.role] || 'neutral'}>{user.role}</Badge>
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                {formatTimestamp(user.createdAt)}
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-right">
                <div className="inline-flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(user)}
                    aria-label={`Edit ${user.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(user)}
                    aria-label={`Delete ${user.name}`}
                    className="text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
