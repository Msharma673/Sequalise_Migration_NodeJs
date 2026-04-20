'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkUpdate(
      'Users',
      { city: 'Prayagraj' },   // value you want
      {} // empty = update all users
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkUpdate(
      'Users',
      { city: null },
      {}
    );
  }
};