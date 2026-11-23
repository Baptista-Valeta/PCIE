module.exports.ProfessorModel = (sequelize, DataTypes) => {
    const Professor = sequelize.define('Professores', {
       id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
       },
       utilizador_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          unique: true
       },
       telefone: {
            type: DataTypes.STRING(30),
            allowNull: false
       },
       numero_agente: {
            type: DataTypes.STRING(70),
            unique: true,
            allowNull: true
       }
    }, {
        timestamps: false,
        tableName: 'Professores'
    });

    return Professor;
};  