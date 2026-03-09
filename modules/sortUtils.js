function sortStringsIgnoreSpaces(arr) {
  return arr.slice().sort((a, b) => {
    const aTrimmed = a.replace(/\s+/g, '');
    const bTrimmed = b.replace(/\s+/g, '');
    return aTrimmed.localeCompare(bTrimmed);
  });
}

module.exports = { sortStringsIgnoreSpaces };