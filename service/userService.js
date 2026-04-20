const { User } = require('../models');

exports.createUser = (data) => User.create(data);
exports.getUsers = () => User.findAll();
exports.getUserById = (id) => User.findByPk(id);
exports.updateUser = (id, data) => User.update(data, { where: { id } });
exports.deleteUser = (id) => User.destroy({ where: { id } });