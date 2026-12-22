/* Progress is kept in this browser only. Nothing is sent anywhere. */
var Store = (function () {
  var KEY = 'csm265-tutor-v1', mem = null;
  var blank = function () { return { mcq: {}, q: {}, stage: {}, notes: {}, marks: {}, mocks: [], drills: [], walks: {}, seen: {}, last: '', exam: '', theme: '', draft: {}, live: null }; };
  function load() { if (mem) return mem; try { mem = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { mem = blank(); } return mem; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); return true; } catch (e) { return false; } }
  return { get: load, set: function (fn) { fn(load()); return save(); }, reset: function () { var t = load().theme; mem = blank(); mem.theme = t; save(); } };
})();
