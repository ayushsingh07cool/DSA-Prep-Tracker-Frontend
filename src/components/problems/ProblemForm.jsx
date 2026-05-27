import { useState } from 'react';
import { TOPICS, DIFFICULTIES, PLATFORMS, STATUSES } from '../../utils/constants';

const defaultForm = {
  title: '', description: '', difficulty: 'Medium', topics: [],
  platform: 'LeetCode', link: '', notes: '', status: 'Not Started', favorite: false,
};

export default function ProblemForm({ initial = defaultForm, onSubmit, loading }) {
  const [form, setForm] = useState(initial);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const toggleTopic = (topic) => {
    setForm((prev) => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter((t) => t !== topic)
        : [...prev.topics, topic],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="label">Title *</label>
        <input name="title" value={form.title} onChange={handleChange} className="input" placeholder="e.g. Two Sum" required />
      </div>

      {/* Description */}
      <div>
        <label className="label">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="input resize-none" rows={3} placeholder="Brief problem description..." />
      </div>

      {/* Difficulty + Platform row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Difficulty *</label>
          <select name="difficulty" value={form.difficulty} onChange={handleChange} className="input">
            {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Platform</label>
          <select name="platform" value={form.platform} onChange={handleChange} className="input">
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
      </div>

      {/* Status + Link row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="input">
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Problem Link</label>
          <input name="link" value={form.link} onChange={handleChange} className="input" placeholder="https://leetcode.com/problems/..." />
        </div>
      </div>

      {/* Topics */}
      <div>
        <label className="label">Topics / Tags</label>
        <div className="flex flex-wrap gap-2 mt-1">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => toggleTopic(topic)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 ${
                form.topics.includes(topic)
                  ? 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/40'
                  : 'bg-surface-700 text-slate-400 border-surface-600 hover:border-slate-500'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="label">Notes (Markdown supported)</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} className="input resize-none font-display text-xs" rows={6} placeholder="# Approach&#10;&#10;Use a hash map to store...&#10;&#10;**Time:** O(n)  **Space:** O(n)" />
      </div>

      {/* Favorite */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="favorite"
          name="favorite"
          checked={form.favorite}
          onChange={handleChange}
          className="w-4 h-4 accent-cyan-400"
        />
        <label htmlFor="favorite" className="text-sm text-slate-400 cursor-pointer">
          ★ Mark as favorite
        </label>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving...' : 'Save Problem'}
        </button>
      </div>
    </form>
  );
}
