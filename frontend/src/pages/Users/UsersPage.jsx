import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { userService } from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { PageLoader } from '../../components/ui/Loader';
import SearchBox from '../../components/common/SearchBox';
import Pagination from '../../components/common/Pagination';
import { EmptyState, ErrorBanner } from '../../components/common/FeedbackStates';
import UserTable from '../../components/tables/UserTable';

const PAGE_SIZE = 5;

export default function UsersPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await userService.getAll();
      setUsers(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSort = useCallback(
    (field) => {
      if (sortBy === field) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortBy(field);
        setSortDir('asc');
      }
    },
    [sortBy],
  );

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = q
      ? users.filter(
          (u) =>
            u.name?.toLowerCase().includes(q) ||
            u.email?.toLowerCase().includes(q) ||
            u.role?.toLowerCase().includes(q),
        )
      : users;

    return [...filtered].sort((a, b) => {
      const valA = String(a[sortBy] ?? '').toLowerCase();
      const valB = String(b[sortBy] ?? '').toLowerCase();
      if (valA < valB) {
        return sortDir === 'asc' ? -1 : 1;
      }
      if (valA > valB) {
        return sortDir === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [users, search, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, currentPage]);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) {
      return;
    }
    setDeleting(true);
    try {
      await userService.remove(pendingDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== pendingDelete.id));
      toast.success(`Deleted ${pendingDelete.name}`);
      setPendingDelete(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete user');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Users
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage platform users with search, sorting, pagination, and full CRUD
          </p>
        </div>
        <Link to="/users/new">
          <Button>
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        </Link>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadUsers} />}

      <Card className="overflow-hidden p-0">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center dark:border-slate-800">
          <SearchBox
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Search users by name, email, or role..."
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing <span className="font-medium text-slate-900 dark:text-white">{filteredAndSorted.length}</span>{' '}
            user{filteredAndSorted.length === 1 ? '' : 's'}
          </p>
        </div>

        {loading ? (
          <PageLoader label="Loading users..." />
        ) : paginatedUsers.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title={search ? 'No matching users' : 'No users yet'}
              description={
                search
                  ? 'Try adjusting your search query.'
                  : 'Get started by creating your first user account.'
              }
              action={
                !search && (
                  <Link to="/users/new">
                    <Button size="sm">
                      <Plus className="h-4 w-4" />
                      Add User
                    </Button>
                  </Link>
                )
              }
            />
          </div>
        ) : (
          <>
            <UserTable
              users={paginatedUsers}
              sortBy={sortBy}
              sortDir={sortDir}
              onSort={handleSort}
              onEdit={(u) => navigate(`/users/${u.id}/edit`)}
              onDelete={(u) => setPendingDelete(u)}
            />
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              totalItems={filteredAndSorted.length}
              onPageChange={setPage}
            />
          </>
        )}
      </Card>

      <Modal
        isOpen={Boolean(pendingDelete)}
        onClose={() => !deleting && setPendingDelete(null)}
        title="Delete user?"
        description={`Are you sure you want to permanently remove ${pendingDelete?.name || 'this user'}? This action cannot be undone.`}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setPendingDelete(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete User'}
            </Button>
          </>
        }
      />
    </motion.div>
  );
}
