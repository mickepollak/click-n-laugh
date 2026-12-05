function pickRandom(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

export default pickRandom;
