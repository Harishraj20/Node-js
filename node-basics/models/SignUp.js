module.exports = (sequelize, DataTypes) => {
  const SignUp = sequelize.define(
    "SignUp",
    {
      username: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "signups",
      timestamps: true,
    },
  );
  return SignUp;
};
