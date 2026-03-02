Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    callback(this[i], i, this);
  }
};

Array.prototype.myMap = function (callback) {
  let result = [];

  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    let transformed = callback(this[i], i, this);
    result.push(transformed);
  }

  return result;
};

Array.prototype.myFilter = function (callback) {
  let result = [];

  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};

Array.prototype.myReduce = function (callback, initialValue) {
  let acc = initialValue;
  let startIndex = 0;

  if (acc === undefined) {
    acc = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (!(i in this)) continue;

    acc = callback(acc, this[i], i, this);
  }

  return acc;
};

Array.prototype.myFlat = function (depth = 1) {
  let result = [];

  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (Array.isArray(this[i]) && depth > 0) {
      result.push(...this[i].myFlat(depth - 1));
    } else {
      result.push(this[i]);
    }
  }

  return result;
};

Array.prototype.mySome = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (callback(this[i], i, this)) return true;
  }

  return false;
};

Array.prototype.myEvery = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (!callback(this[i], i, this)) {
      return false;
    }
  }

  return true;
};

Array.prototype.myFind = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (callback(this[i], i, this)) {
      return this[i];
    }
  }

  return undefined;
};

Array.prototype.myIncludes = function (searchElement, fromIndex = 0) {
  let start = fromIndex >= 0 ? fromIndex : this.length + fromIndex;
  if (start < 0) start = 0;

  for (let i = start; i < this.length; i++) {
    if (!(i in this)) continue;

    if (
      this[i] === searchElement ||
      (Number.isNaN(this[i]) && Number.isNaN(searchElement))
    ) {
      return true;
    }
  }

  return false;
};

Array.prototype.myFindIndex = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;

    if (callback(this[i], i, this)) {
      return i;
    }
  }

  return -1;
};

Array.prototype.myIndexOf = function (searchElement, fromIndex = 0) {
  let start = fromIndex >= 0 ? fromIndex : this.length + fromIndex;
  if (start < 0) start = 0;

  for (let i = start; i < this.length; i++) {
    if (!(i in this)) continue;

    if (this[i] === searchElement) {
      return i;
    }
  }

  return -1;
};

Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;

  const uniqueKey = Symbol();

  context[uniqueKey] = this;

  const result = context[uniqueKey](...args);

  delete context[uniqueKey];

  return result;
};

Function.prototype.myApply = function (context, argsArray) {
  context = context || globalThis;
  const uniqueKey = Symbol();

  context[uniqueKey] = this;

  const result = context[uniqueKey](...(argsArray || []));

  delete context[uniqueKey];

  return result;
};

Function.prototype.myBind = function (context, ...bindArgs) {
  const originalFunc = this;

  return function (...callArgs) {
    return originalFunc.apply(context, [...bindArgs, ...callArgs]);
  };
};
