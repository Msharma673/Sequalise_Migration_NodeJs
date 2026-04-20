module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Users', [
      { firstName: 'John', lastName: 'Doe', email: 'john@test.com', createdAt: new Date(), updatedAt: new Date() }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};