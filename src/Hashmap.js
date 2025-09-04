export function HashMap(initialCapacity = 16, loadFactor = 0.75) {
  let capacity = initialCapacity;
  let buckets = new Array(capacity).fill(null).map(() => []);
  let size = 0;

  function checkIndex(index) {
    if (index < 0 || index >= buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  // Hash function to convert key → bucket index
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
      for (const [k, v] of bucket) {
        set(k, v);
      }
    }
  }

  function set(key, value) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];

    // Look for the key in the bucket
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        // Key exists → update value
        bucket[i][1] = value;
        return; // done (don’t increase size)
      }
    }

    // Key doesn’t exist → insert new entry
    bucket.push([key, value]);
    size++;

    // Resize if load factor exceeded
    if (size / capacity > loadFactor) {
      resize();
    } 
  }


  function get(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];


    for (let [k, v] of bucket) {
      if (k === key) return v;
    }
    return null;
  }

  function has(key) {
    return get(key) !== null;
  }

  function remove(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        size--;
        return true;
      }
    }
    return false;
  }

  function length() {
    return size;
  }

  function clear() {
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;
  }

  function keys() {
    const allKeys = [];
    for (const bucket of buckets) {
        for (const [k] of bucket) {
            allKeys.push(k);
        }
    }
    return allKeys;
  }

  function values() {
    const allValues = [];
    for (const bucket of buckets) {
        for (const [, v] of bucket) {
            allValues.push(v);
        }
    }
    return allValues;
  }

  function entries() {
    const allEntries = [];
    for (const bucket of buckets) {
        for (const [k, v] of bucket) {
            allEntries.push([k, v]);
        }
    }
    return allEntries;
  }

  return {
    set,
    get,
    has,
    remove,
    hash,        // exposed for debugging
    length,
    clear,
    keys,
    values,
    entries,
    get capacity() { return capacity; }
  };
}