'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.addColumn('vehiculos', 'usuarioId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "usuarios",
        key: "id",   
      },
      onDelete: "CASCADE",
     } )
  },

  async down (queryInterface, ) {
  await queryInterface.removeColumn('vehiculos', 'usuarioId')
  }
};
