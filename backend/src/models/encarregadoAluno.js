module.exports.EncarregadoAlunoModel = (sequelize, DataTypes) => {
    const encarregadoAluno = sequelize.define('EncarregadoAluno', {
       id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
       },
       encarregado_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
       },
       aluno_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
       },
       grau_parentesco: {
            type: DataTypes.STRING(40),
            allowNull: true
       },
       responsavel_principal: {
            type: DataTypes.BOOLEAN,
            allowNull: true
       },
       estado: {
            type: DataTypes.ENUM("activo", "inactivo"),
            allowNull: false,
            defaultValue: "inactivo"
       }
    }, {
        timestamps: false,
        tableName: 'EncarregadoAluno',
        indexes: [
            {
                unique: true,
                fields: ["encarregado_id", "aluno_id"]
            }
        ]
    });

    return encarregadoAluno;
};  