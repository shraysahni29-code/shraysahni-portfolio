"use client";

type LogoutButtonProps = {
  formAction: (formData: FormData) => void | Promise<void>;
};

export function LogoutButton({ formAction }: LogoutButtonProps) {
  return (
    <form action={formAction}>
      <button
        type="submit"
        className="inline-flex h-10 items-center justify-center rounded-full border border-slate-700 px-5 text-sm text-slate-200 hover:border-slate-500"
        onClick={(event) => {
          const confirmed = window.confirm("Are you sure you want to logout?");
          if (!confirmed) {
            event.preventDefault();
          }
        }}
      >
        Logout
      </button>
    </form>
  );
}

