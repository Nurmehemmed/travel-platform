"use client";

import React from "react";
import { UserItem, AdminLanguage } from "./types";

interface UsersTabProps {
  language: AdminLanguage;
  adminT: any;
  usersList: UserItem[];
  handleUpdateUserRole: (id: string, role: string) => void;
}

export const UsersTab: React.FC<UsersTabProps> = ({
  language,
  adminT,
  usersList,
  handleUpdateUserRole,
}) => {
  return (
    <div className="rounded-2xl border border-sky-100/80 bg-white shadow-soft-card overflow-hidden">
      <div className="p-5 border-b border-sky-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-base text-ink-heading">
            {adminT.usersTab.title} ({usersList.length})
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            {adminT.usersTab.subtitle}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-wash-input/80 text-ink-muted font-semibold border-b border-sky-100/80">
            <tr>
              <th className="px-6 py-3.5">{adminT.usersTab.colUser}</th>
              <th className="px-6 py-3.5">{adminT.common.email}</th>
              <th className="px-6 py-3.5">{adminT.usersTab.colRole}</th>
              <th className="px-6 py-3.5">
                {language === "AZ" ? "Sifariş Sayı" : "Bookings Placed"}
              </th>
              <th className="px-6 py-3.5">{adminT.usersTab.colCreated}</th>
              <th className="px-6 py-3.5 text-right">
                {language === "AZ" ? "Rol Təyin Et" : "Assign Role"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {usersList.map((u) => (
              <tr key={u.id} className="hover:bg-wash-input/40 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shadow-2xs ${
                        u.role === "admin"
                          ? "bg-cobalt text-white"
                          : "bg-sun text-brand-950"
                      }`}
                    >
                      {u.name ? u.name.charAt(0).toUpperCase() : u.email.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-ink-heading">
                      {u.name || adminT.usersTab.userRole}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-ink-primary font-mono text-[11px]">
                  {u.email}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      u.role === "admin"
                        ? "bg-wash-lavender text-cobalt"
                        : u.role === "agent"
                        ? "bg-wash-sky text-cobalt"
                        : "bg-wash-input text-ink-primary"
                    }`}
                  >
                    {u.role === "admin"
                      ? adminT.usersTab.adminRole
                      : u.role === "agent"
                      ? adminT.usersTab.staffRole
                      : adminT.usersTab.userRole}
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold text-ink-heading">
                  {u.bookingCount || 0}
                </td>
                <td className="px-6 py-4 text-ink-muted">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-1 rounded-xl bg-wash-input p-1 border border-sky-100">
                    {[
                      { value: "customer", label: adminT.usersTab.userRole },
                      { value: "agent", label: adminT.usersTab.staffRole },
                      { value: "admin", label: adminT.usersTab.adminRole },
                    ].map((roleOpt) => (
                      <button
                        key={roleOpt.value}
                        type="button"
                        onClick={() => handleUpdateUserRole(u.id, roleOpt.value)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
                          u.role === roleOpt.value
                            ? "bg-cobalt text-white shadow-2xs"
                            : "text-ink-muted hover:text-cobalt hover:bg-white"
                        }`}
                      >
                        {roleOpt.label}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {usersList.length === 0 && (
          <div className="py-10 text-center text-xs text-ink-muted">
            {language === "AZ" ? "İstifadəçi tapılmadı." : "No users found."}
          </div>
        )}
      </div>
    </div>
  );
};
