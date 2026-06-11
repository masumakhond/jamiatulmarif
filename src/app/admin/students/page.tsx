"use client";
import { useEffect, useState } from "react";

interface Student {
  id: string;
  name: string;
  studentId: string;
  class: string;
  department: string;
  joiningYear: number;
  photo: string | null;
}

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    class: "",
    department: "",
    photo: "",
    joiningYear: new Date().getFullYear(),
    bio: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      name: "",
      studentId: "",
      class: "",
      department: "",
      photo: "",
      joiningYear: new Date().getFullYear(),
      bio: "",
    });
    setShowForm(false);
    fetchStudents();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("মুছে ফেলবেন?")) return;
    await fetch(`/api/students/${id}`, { method: "DELETE" });
    fetchStudents();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">স্টুডেন্ট</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + নতুন স্টুডেন্ট
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">নাম *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">স্টুডেন্ট আইডি *</label>
              <input
                type="text"
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ক্লাস *</label>
              <input
                type="text"
                value={form.class}
                onChange={(e) => setForm({ ...form, class: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">বিভাগ *</label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ভর্তির বছর *</label>
              <input
                type="number"
                value={form.joiningYear}
                onChange={(e) => setForm({ ...form, joiningYear: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ছবির URL</label>
              <input
                type="text"
                value={form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">বায়ো</label>
            <textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={3}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
              সেভ করুন
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded hover:bg-gray-300"
            >
              বাতিল
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-gray-500">লোড হচ্ছে...</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">নাম</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">আইডি</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">ক্লাস</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">বিভাগ</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="px-6 py-4 text-sm text-gray-800 flex items-center gap-2">
                    {student.photo && (
                      <img src={student.photo} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                    )}
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{student.studentId}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{student.class}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{student.department}</td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="text-red-500 hover:underline"
                    >
                      মুছুন
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && (
            <p className="text-center text-gray-500 py-8">কোনো স্টুডেন্ট নেই</p>
          )}
        </div>
      )}
    </div>
  );
}