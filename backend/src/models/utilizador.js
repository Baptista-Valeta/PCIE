const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

module.exports.UtilizadorModel = sequelize.define('Utilizadores', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
   },
   nome: {
      type: DataTypes.STRING(120),
      allowNull: false
   },
   email: {
      type: DataTypes.STRING(180),
      unique: true,
      allowNull: false
   },
   senha: {
      type: DataTypes.STRING,
      allowNull: false
   },
   perfil: {
      type: DataTypes.ENUM('administrador', 'professor', 'encarregado'),
      allowNull: false,
      defaultValue: 'encarregado'        
   },
   estado: {
      type: DataTypes.ENUM('activo', 'inactivo'),
      allowNull: false,
      defaultValue: 'inactivo'
   }
}, {
   tableName: 'Utilizadores',
   timestamps: true,
   createdAt: 'data_criacao',
   updatedAt: 'data_atualizacao'
});