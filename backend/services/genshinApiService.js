const axios = require("axios");
const BASE_URL = "https://genshin.jmp.blue";

exports.fetchCharacters = async () => {
  const res = await axios.get(`${BASE_URL}/characters`);
  return res.data;
};

exports.fetchCharacterDetail = async (name) => {
  const res = await axios.get(`${BASE_URL}/characters/${name}`);
  return res.data;
};

exports.fetchWeapons = async () => {
  const res = await axios.get(`${BASE_URL}/weapons`);
  return res.data;
};

exports.fetchWeaponDetail = async (name) => {
  const res = await axios.get(`${BASE_URL}/weapons/${name}`);
  return res.data;
};
