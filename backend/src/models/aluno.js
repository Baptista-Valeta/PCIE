const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

module.exports.AlunoModel = sequelize.define('Alunos', {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
   },
   nome_completo: {
      type: DataTypes.STRING(160),
      allowNull: false
   },
   data_nascimento: {
      type: DataTypes.DATEONLY,
      allowNull: true,
   },
   genero: {
      type: DataTypes.ENUM("Masculino", "Feminino"),
      defaultValue: 'Masculino',
      allowNull: true
   },
   numero_processo: {
      type: DataTypes.STRING(70),
      unique: true,
      allowNull: false
   },
   estado: {
      type: DataTypes.ENUM('activo', 'inactivo'),
      defaultValue: 'inactivo'
   }
}, {
   tableName: "Alunos",
   timestamps: true,
   createdAt: 'data_criacao',
   updatedAt: 'data_atualizacao'
});