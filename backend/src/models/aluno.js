module.exports.AlunoModel = (sequelize, DataTypes) => {
    const Aluno = sequelize.define('Alunos', {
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
        timestamps: true,
        tableName: "Alunos"
    });

    return Aluno;
};