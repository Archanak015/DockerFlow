import { useForm } from 'react-hook-form';
import { Save } from 'lucide-react';
import { Input, Select } from '../ui/Input';
import Button from '../ui/Button';

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Admin' },
  { value: 'engineer', label: 'Engineer' },
  { value: 'viewer', label: 'Viewer' },
];

export default function UserForm({
  defaultValues = { name: '', email: '', role: 'engineer' },
  onSubmit,
  onCancel,
  submitLabel = 'Save User',
  isSubmitting = false,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Full Name"
        placeholder="e.g., Priya Nair"
        error={errors.name?.message}
        {...register('name', {
          required: 'Name is required',
          minLength: { value: 2, message: 'Name must be at least 2 characters' },
          maxLength: { value: 80, message: 'Name must be 80 characters or fewer' },
        })}
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="e.g., priya.nair@example.com"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address',
          },
        })}
      />

      <Select
        label="Role"
        options={ROLE_OPTIONS}
        error={errors.role?.message}
        {...register('role', { required: 'Role is required' })}
      />

      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          <Save className="h-4 w-4" />
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
