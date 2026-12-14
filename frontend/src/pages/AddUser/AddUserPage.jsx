import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { userService } from '../../services/api';
import Card from '../../components/ui/Card';
import UserForm from '../../components/forms/UserForm';

export default function AddUserPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await userService.create(values);
      toast.success('User created successfully');
      navigate('/users');
    } catch (err) {
      toast.error(err.message || 'Failed to create user');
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
          Add User
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Create a new user account in the DockerFlow API store
        </p>
      </div>

      <Card>
        <UserForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/users')}
          submitLabel="Create User"
          isSubmitting={submitting}
        />
      </Card>
    </motion.div>
  );
}
