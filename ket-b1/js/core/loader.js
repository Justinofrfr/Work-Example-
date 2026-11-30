(function (root) {
  'use strict';
  const registry = new Map();
  const cache = new Map();
  const loading = new Set();

  function define(name, deps, factory) {
    if (registry.has(name)) throw new Error('Module already defined: ' + name);
    registry.set(name, { deps, factory });
  }

  function require(name) {
    if (cache.has(name)) return cache.get(name);
    const mod = registry.get(name);
    if (!mod) throw new Error('Unknown module: ' + name);
    if (loading.has(name)) throw new Error('Circular dependency: ' + name);
    loading.add(name);
    const value = mod.factory(...mod.deps.map(require));
    loading.delete(name);
    cache.set(name, value);
    return value;
  }

  const bank = [];
  function addQuestions(list) {
    for (const q of list) bank.push(Object.freeze(q));
  }

  root.KET = Object.freeze({ define, require, addQuestions, bank });
})(window);
