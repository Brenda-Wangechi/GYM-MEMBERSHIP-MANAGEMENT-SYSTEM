import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const ExerciseTable = ({ exercises = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Muscle Group</th>
              <th className="p-4">Description</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {exercises.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-400">
                  No exercises found.
                </td>
              </tr>
            ) : (
              exercises.map((exercise) => (
                <tr key={exercise.id} className="hover:bg-gray-50">
                  <td className="p-4 text-gray-500">{exercise.id}</td>
                  <td className="p-4 font-medium">{exercise.name}</td>
                  <td className="p-4 text-gray-600">{exercise.muscle_group || "—"}</td>
                  <td className="p-4 text-gray-600 max-w-xs truncate">
                    {exercise.description || "—"}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit && onEdit(exercise)}
                        className="p-2 rounded-lg text-gray-500 hover:bg-green-50 hover:text-green-600 transition"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => onDelete && onDelete(exercise)}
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

export default ExerciseTable;
