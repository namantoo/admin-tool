"use client";

import type { User } from "@/types";

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  return (
    <div
      className="rounded overflow-hidden"
      style={{ border: "1px solid var(--border)" }}
    >
      <table className="w-full text-sm">
        <thead style={{ borderBottom: "1px solid var(--border)", background: "var(--cream)" }}>
          <tr>
            {["Name", "Email", "Role", "Status", "Joined", ""].map((h) => (
              <th
                key={h}
                className="px-5 py-3 text-left"
                style={{ color: "var(--ink-muted)", fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr
              key={user.id}
              style={{
                borderTop: i > 0 ? "1px solid var(--border)" : undefined,
                background: "var(--cream)",
              }}
            >
              <td className="px-5 py-3.5 font-medium text-[var(--ink)]">{user.name}</td>
              <td className="px-5 py-3.5 text-[var(--ink-muted)]">{user.email}</td>
              <td className="px-5 py-3.5">
                {user.role === "ROLE_ADMIN" ? (
                  <span className="badge-admin">Admin</span>
                ) : (
                  <span className="badge-user">User</span>
                )}
              </td>
              <td className="px-5 py-3.5">
                {user.active ? (
                  <span className="badge-active">Active</span>
                ) : (
                  <span className="badge-inactive">Inactive</span>
                )}
              </td>
              <td className="px-5 py-3.5 text-[var(--ink-muted)] tabular-nums">
                {new Date(user.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-4 justify-end">
                  <button
                    onClick={() => onEdit(user)}
                    className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors uppercase tracking-widest"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(user)}
                    className="text-xs text-[var(--rouge)] hover:opacity-70 transition-opacity uppercase tracking-widest"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-10 text-center text-[var(--ink-faint)] text-sm"
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
