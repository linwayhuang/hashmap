export function HashSet(initialCapacity = 16, loadFactor = 0.75) {
  let capacity = initialCapacity;
  let buckets = new Array(capacity).fill(null).map(() => []);
  let size = 0;

  function checkIndex(index) {
    if (index < 0 || index >= buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  function hash(key) {
    const strKey = String(key);
    let hashCode = 0;
    for (let i = 0; i < strKey.length; i++) {
      hashCode = (hashCode * 31 + strKey.charCodeAt(i)) % Number.MAX_SAFE_INTEGER;
    }
    return hashCode % capacity;
  }

  function resize() {
    const oldBuckets = buckets;
    capacity *= 2;
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;

    for (const bucket of oldBuckets) {
      for (const k of bucket) {
        set(k);
      }
    }
  }

  function set(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i] === key) {
        return; // already exists → do nothing
      }
    }

    bucket.push(key);
    size++;

    if (size / capacity > loadFactor) {
      resize();
    }
  }

  function has(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i] === key) {
        return true;
      }
    }
    return false;
  }

  function remove(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i] === key) {
        bucket.splice(i, 1);
        size--;
        return true;
      }
    }
    return false;
  }

  function clear() {
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;
  }

  function keys() {
    const allKeys = [];
    for (const bucket of buckets) {
      for (const k of bucket) {
        allKeys.push(k);
      }
    }
    return allKeys;
  }

  function length() {
    return size;
  }

  return {
    set,
    has,
    remove,
    clear,
    keys,
    length,
    hash,        // for debugging
    get capacity() { return capacity; }
  };
}
