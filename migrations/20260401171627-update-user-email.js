'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Update email for specific user
    await queryInterface.bulkUpdate(
      'Users',
      { email: 'newemail@test.com' },
      { id: 1 } // condition
    );
  },

  async down(queryInterface, Sequelize) {
    // revert back (optional)
    await queryInterface.bulkUpdate(
      'Users',
      { email: 'oldemail@test.com' },
      { id: 1 }
    );
  }
};