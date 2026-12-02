'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addColumn('usuarios', 'email', {
        type: Sequelize.STRING(254),
        // Permite conservar los usuarios existentes que todavía no tienen email.
        allowNull: true,
      }, { transaction });

      await queryInterface.addIndex('usuarios', ['email'], {
        name: 'usuarios_email_unique',
        unique: true,
        transaction,
      });
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeIndex('usuarios', 'usuarios_email_unique', { transaction });
      await queryInterface.removeColumn('usuarios', 'email', { transaction });
    });
  },
};
