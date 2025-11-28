function parseInput(str) {
  if (!str || !str.trim()) return [];
  return str.split(',').map(s => s.trim()).filter(s => s.length > 0).map(s => {
    const n = Number(s);
    if (Number.isNaN(n)) throw new Error('Entrada contém valor não numérico: "' + s + '"');
    return n;
  });
}

function showOriginal(arr) {
  document.getElementById('original').textContent = arr.length ? arr.join(', ') : '—';
}

function showSorted(arr) {
  document.getElementById('sorted').textContent = arr.length ? arr.join(', ') : '—';
}
function bubbleSort(a) {
  const arr = a.slice();
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}
function selectionSort(a) {
  const arr = a.slice();
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
    }
  }
  return arr;
}
function insertionSort(a) {
  const arr = a.slice();
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
function merge(left, right) {
  const res = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      res.push(left[i++]);
    } else {
      res.push(right[j++]);
    }
  }
  while (i < left.length) res.push(left[i++]);
  while (j < right.length) res.push(right[j++]);
  return res;
}
function mergeSort(a) {
  if (a.length <= 1) return a.slice();
  const mid = Math.floor(a.length / 2);
  const left = mergeSort(a.slice(0, mid));
  const right = mergeSort(a.slice(mid));
  return merge(left, right);
}
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('inputSeq');
  const btnBubble = document.getElementById('btnBubble');
  const btnSelection = document.getElementById('btnSelection');
  const btnInsertion = document.getElementById('btnInsertion');
  const btnMerge = document.getElementById('btnMerge');
  const btnClear = document.getElementById('btnClear');
  const originalEl = document.getElementById('original');
  const sortedEl = document.getElementById('sorted');
  function withParsed(fn) {
    try {
      const arr = parseInput(input.value);
      showOriginal(arr);
      const result = fn(arr);
      showSorted(result);
    } catch (err) {
      originalEl.textContent = "Erro na entrada";
      sortedEl.textContent = err.message;
    }
  }

  btnBubble.addEventListener('click', () => withParsed(bubbleSort));
  btnSelection.addEventListener('click', () => withParsed(selectionSort));
  btnInsertion.addEventListener('click', () => withParsed(insertionSort));
  btnMerge.addEventListener('click', () => withParsed(mergeSort));
  
  btnClear.addEventListener('click', () => {
    input.value = '';
    originalEl.textContent = '—';
    sortedEl.textContent = '—';
  });
});