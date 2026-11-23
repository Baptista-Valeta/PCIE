module.exports.EncarregadoModel = (sequelize, DataTypes) => {
    const Encarregado = sequelize.define('Encarregados', {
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
       endereco: {
            type: DataTypes.STRING,
            allowNull: true
       }
    }, {
        timestamps: false,
        tableName: "Encarregados"
    });

    return Encarregado;
};