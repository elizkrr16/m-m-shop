import { useEffect, useState } from 'react';

export function usePostForm(editingPost) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title || '');
      setBody(editingPost.body || '');
    } else {
      setTitle('');
      setBody('');
    }
  }, [editingPost]);

  const reset = () => {
    setTitle('');
    setBody('');
  };

  return {
    title,
    body,
    setTitle,
    setBody,
    reset,
  };
}
