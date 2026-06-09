'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('FrontUsers', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      display_name: {
        type: Sequelize.STRING,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      role: {
        type: Sequelize.ENUM('customer', 'vender'),
        allowNull: false,
        defaultValue: 'customer',
      },
      avatar: {
        type: Sequelize.STRING,
      },
      banner: {
        type: Sequelize.STRING,
      },
      phone: {
        type: Sequelize.STRING,
      },
      location: {
        type: Sequelize.STRING,
      },
      total_comment: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      payment: {
        type: Sequelize.STRING,
      },
      strike: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('FrontUsers');
  },
};
