"use client";

import { useEffect, useState, useCallback } from "react";
import { usersApi } from "@/lib/api";
import { UserTable } from "@/components/ui/UserTable";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import type { User } from "@/types";

export default function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({ name: "", role: "", active: true });
  const [saving, setSaving] = useState(false);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    usersApi.getAll()
      .then((res) => setUsers(res.data))
      .catch(() => toast("Failed to load users", "error"))
      .finally(() => setLoading(false));
  }, [toast]);

  useEffect(fetchUsers, [fetchUsers]);

  const openEdit = (user: User) => {
    setEditTarget(user);
    setEditForm({ name: user.name, role: user.role, active: user.active });
  };

  const handleSave = async () => {
    if (!editTarget) return;
    setSaving(true);
    try {
      await usersApi.update(editTarget.id, editForm);
      toast("User updated successfully", "success");
      fetchUsers();
      setEditTarget(null);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { error?: string } } };
      toast(e.response?.data?.error ?? "Failed to save changes", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await usersApi.delete(deleteTarget.id);
      toast(`${deleteTarget.name} deleted`, "success");
      fetchUsers();
      setDeleteTarget(null);
    } catch {
      toast("Failed to delete user", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-8 py-10 space-y-8">

      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <span className="label-rouge">
            <span className="text-[var(--rouge)] mr-1.5">•</span>
            User Management
          </span>
          <h1 className="font-display font-bold text-[var(--ink)] text-4xl mt-3 leading-tight">
            Users.
          </h1>
          <p className="text-[var(--ink-muted)] text-sm mt-2">
            {loading ? "Loading…" : `${users.length} registered user${users.length !== 1 ? "s" : ""}`}
          </p>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 rounded" style={{ background: "var(--cream-dark)" }} />
          ))}
        </div>
      ) : (
        <UserTable users={users} onEdit={openEdit} onDelete={setDeleteTarget} />
      )}

      {/* ── Edit Modal ───────────────────────────────────── */}
      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit user">
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
              Name
            </label>
            <input
              className="input-field"
              value={editForm.name}
              onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
              Role
            </label>
            <select
              className="input-field"
              value={editForm.role}
              onChange={(e) => setEditForm((f) => ({ ...f, role: e.target.value }))}
            >
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              type="checkbox"
              id="active-toggle"
              checked={editForm.active}
              onChange={(e) => setEditForm((f) => ({ ...f, active: e.target.checked }))}
              className="rounded border-[var(--border)]"
            />
            <label htmlFor="active-toggle" className="text-sm text-[var(--ink)]">
              Active account
            </label>
          </div>

          <div className="flex gap-2 pt-2">
            <button className="btn-primary flex-1" onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </button>
            <button className="btn-secondary flex-1" onClick={() => setEditTarget(null)}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* ── Delete Confirm Modal ─────────────────────────── */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete user">
        <div className="space-y-5">
          <p className="text-sm text-[var(--ink-muted)]">
            Are you sure you want to permanently delete{" "}
            <span className="text-[var(--ink)] font-medium">{deleteTarget?.name}</span>?
            This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <button className="btn-danger flex-1" onClick={handleDelete} disabled={saving}>
              {saving ? "Deleting…" : "Delete user"}
            </button>
            <button className="btn-secondary flex-1" onClick={() => setDeleteTarget(null)}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
