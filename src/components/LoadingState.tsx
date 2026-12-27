interface Props {
  loading: boolean;
  error: string;
}

export default function LoadingState({ loading, error }: Props) {
  if (loading) {
    return (
      <p role="status" className="text-center py-10 text-slate-500">
        Loading...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="bg-red-100 text-red-700 rounded-lg p-4">
        {error}
      </p>
    );
  }

  return null;
}