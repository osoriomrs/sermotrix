"use client";

export default function SubmitButton({ children, disabled }) {
  return <button disabled={disabled}>{children}</button>;
}
