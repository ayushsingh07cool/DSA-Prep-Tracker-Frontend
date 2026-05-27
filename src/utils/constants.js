// DSA Topics
export const TOPICS = [
  'Array', 'String', 'Linked List', 'Stack', 'Queue', 'Hash Map',
  'Tree', 'Binary Search Tree', 'Graph', 'Heap', 'Trie',
  'Dynamic Programming', 'Greedy', 'Backtracking', 'Recursion',
  'Binary Search', 'Two Pointer', 'Sliding Window',
  'Bit Manipulation', 'Math', 'Sorting', 'Divide & Conquer',
  'Union Find', 'Segment Tree', 'Monotonic Stack',
];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const PLATFORMS = [
  'LeetCode', 'Codeforces', 'GeeksForGeeks', 'HackerRank',
  'InterviewBit', 'CodeChef', 'AtCoder', 'Other',
];

export const STATUSES = ['Not Started', 'Solved', 'Revised'];

// Difficulty badge class
export const getDifficultyClass = (difficulty) => {
  const map = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' };
  return map[difficulty] || 'badge-easy';
};

// Status badge class
export const getStatusClass = (status) => {
  const map = {
    'Not Started': 'badge-status-not',
    'Solved': 'badge-status-solved',
    'Revised': 'badge-status-revised',
  };
  return map[status] || 'badge-status-not';
};

// Format date for display
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

// Days since a date
export const daysSince = (dateStr) => {
  if (!dateStr) return null;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

// Export problems to JSON file
export const exportToJSON = (problems) => {
  const dataStr = JSON.stringify(problems, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dsa-problems-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

// Parse imported JSON file
export const importFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(Array.isArray(data) ? data : [data]);
      } catch {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

// Chart colors
export const CHART_COLORS = {
  Easy: 'rgba(34, 197, 94, 0.8)',
  Medium: 'rgba(234, 179, 8, 0.8)',
  Hard: 'rgba(239, 68, 68, 0.8)',
  'Not Started': 'rgba(100, 116, 139, 0.8)',
  Solved: 'rgba(0, 229, 255, 0.8)',
  Revised: 'rgba(168, 85, 247, 0.8)',
};
