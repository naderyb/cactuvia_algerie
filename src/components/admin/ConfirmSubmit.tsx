"use client";

/** Bouton d’envoi qui demande confirmation avant d’agir. */
export default function ConfirmSubmit({
  message,
  children,
}: {
  message: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className="btn border border-orange"
    >
      {children}
    </button>
  );
}
