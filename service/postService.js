const { Post } = require('../models');

exports.createPost = (data) => Post.create(data);
exports.getPosts = () => Post.findAll();
exports.getPostById = (id) => Post.findByPk(id);
exports.updatePost = (id, data) => Post.update(data, { where: { id } });
exports.deletePost = (id) => Post.destroy({ where: { id } });