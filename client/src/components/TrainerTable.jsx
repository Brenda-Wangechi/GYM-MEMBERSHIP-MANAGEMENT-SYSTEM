import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const TrainerTable = ({ trainers = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {trainers.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-400">
                  No trainers found.
                </td>
              </tr>
            ) : (
              trainers.map((trainer) => (
                <tr key={trainer.id} className="hover:bg-gray-50">
                  <td className="p-4 text-gray-500">{trainer.id}</td>
                  <td className="p-4 font-medium">{trainer.name}</td>
                  <td className="p-4 text-gray-600">{trainer.email}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit && onEdit(trainer)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-green-50 hover:text-green-600 transition"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => onDelete && onDelete(trainer)}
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

export default TrainerTable;
