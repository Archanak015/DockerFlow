import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { userService } from '../../services/api';
import Card from '../../components/ui/Card';
import { PageLoader } from '../../components/ui/Loader';
import { ErrorBanner } from '../../components/common/FeedbackStates';
import UserForm from '../../components/forms/UserForm';

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await userService.getById(id);
      setUser(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load user');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await userService.update(id, values);
      toast.success('User updated successfully');
      navigate('/users');
    } catch (err) {
      toast.error(err.message || 'Failed to update user');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-2xl space-y-6"
    >
      <div>
        <Link
          to="/users"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Users
        </Link>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Edit User
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Update user profile details and role permissions
        </p>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadUser} />}

      {loading ? (
        <Card>
          <PageLoader label="Loading user details..." />
        </Card>
      ) : (
        user && (
          <Card>
            <UserForm
              defaultValues={{ name: user.name, email: user.email, role: user.role }}
              onSubmit={handleSubmit}
              onCancel={() => navigate('/users')}
              submitLabel="Update User"
              isSubmitting={submitting}
            />
          </Card>
        )
      )}
    </motion.div>
  );
}
