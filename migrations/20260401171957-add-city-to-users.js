'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'city', {
      type: Sequelize.STRING,
      allowNull: true   // or false if required
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'city');
  }
};