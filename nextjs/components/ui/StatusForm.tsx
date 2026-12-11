'use client';

import { createContext, useContext, useState, type ComponentProps, type FormEvent } from 'react';

const StatusContext = createContext('');

/**
 * A form that only checks its fields and shows a line (data-invalid or data-sent): nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export function StatusForm(props: ComponentProps<'form'> & { 'data-sent': string; 'data-invalid': string }) {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(props['data-invalid']);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    setStatus(props['data-sent']);
    form.reset();
  };
  return (
    <StatusContext.Provider value={status}>
      <form {...props} onSubmit={submit} />
    </StatusContext.Provider>
  );
}

/** The live-region line of the surrounding StatusForm. */
export function FormStatus({ className }: { className: string }) {
  const status = useContext(StatusContext);
  return <p className={className} role="status" aria-live="polite">{status}</p>;
}
