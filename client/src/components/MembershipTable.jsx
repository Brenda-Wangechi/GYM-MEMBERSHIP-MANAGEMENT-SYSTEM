import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const MembershipTable = ({ memberships = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Type</th>
              <th className="p-4">Start Date</th>
              <th className="p-4">Expiry Date</th>
              <th className="p-4">User ID</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {memberships.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-400">
                  No memberships found.
                </td>
              </tr>
            ) : (
              memberships.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50">
                  <td className="p-4 text-gray-500">{m.id}</td>
                  <td className="p-4 font-medium">{m.membership_type}</td>
                  <td className="p-4 text-gray-600">{m.start_date}</td>
                  <td className="p-4 text-gray-600">{m.expiry_date}</td>
                  <td className="p-4 text-gray-600">{m.user_id}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit && onEdit(m)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-green-50 hover:text-green-600 transition"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => onDelete && onDelete(m)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MembershipTable;
