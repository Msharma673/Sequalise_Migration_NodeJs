const userService = require('../service/userService');

exports.create = async (req, res) => {
  const data = await userService.createUser(req.body);
  res.json(data);
};

exports.getAll = async (req, res) => {
  const data = await userService.getUsers();
  res.json(data);
};